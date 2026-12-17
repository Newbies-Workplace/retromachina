import { XIcon } from "lucide-react";
import type React from "react";
import { useState } from "react";
import type { UserRole } from "shared/model/user/user.role";
import { toast } from "sonner";
import { UserAvatar } from "@/components/molecules/user_avatar/UserAvatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUser } from "@/context/user/UserContext.hook";
import { useTeamData } from "@/hooks/useTeamData";
import { useTeamRole } from "@/hooks/useTeamRole";
import { useTeamStore } from "@/store/useTeamStore";

type UserPickerProps = {
  teamId: string;
};

export const TeamMemberPicker: React.FC<UserPickerProps> = ({ teamId }) => {
  const [email, setEmail] = useState<string>("");

  const { users, invites } = useTeamData(teamId);
  const { user } = useUser();
  const { isOwner, role: currentUserRole } = useTeamRole(teamId);
  const { putTeamMember, removeTeamMember } = useTeamStore();

  const onUserAdd = () => {
    const mailRegex = /\S+@\S+\.\S+/;
    const trimmedEmail = email.trim();

    if (trimmedEmail.length === 0 || !mailRegex.test(trimmedEmail)) {
      return;
    }

    if (users.map((user) => user.email).includes(trimmedEmail)) {
      toast.error("Użytkownik o podanym adresie email już istnieje");
      return;
    }

    putTeamMember(teamId, { email: trimmedEmail, role: "USER" })
      .then(() => {
        setEmail("");
      })
      .catch(() => {
        toast.error("Wystąpił błąd podczas dodawania użytkownika");
      });
  };

  const onUserRoleChange = (email: string, role: UserRole) => {
    putTeamMember(teamId, { email: email, role }).catch(() => {
      toast.error("Wystąpił błąd podczas zmiany roli użytkownika");
    });
  };

  const onUserDelete = (email: string) => {
    removeTeamMember(teamId, email).catch(() => {
      toast.error("Wystąpił błąd podczas usuwania użytkownika");
    });
  };

  return (
    <div
      className={
        "flex flex-col items-center gap-2 min-w-[100px] min-h-[34px] rounded-lg"
      }
    >
      {[...users, ...invites].map((member) => {
        const isCurrentUser = member.email === user?.email;
        const hasHigherRoleThanCurrentUser = hasHigherRole(
          currentUserRole ?? "USER",
          member.role,
        );

        const enableRoleChanging =
          !isCurrentUser && !hasHigherRoleThanCurrentUser;

        return (
          <TeamMember
            avatarUrl={
              "avatar_link" in member ? member?.avatar_link : undefined
            }
            key={member.email}
            email={member.email}
            role={member.role}
            maxRole={currentUserRole ?? "USER"}
            onRoleChange={
              enableRoleChanging
                ? (role) => onUserRoleChange(member.email, role)
                : undefined
            }
            onDelete={
              isOwner && !isCurrentUser
                ? () => onUserDelete(member.email)
                : undefined
            }
          />
        );
      })}

      <div className="flex w-full items-center gap-2">
        <Input
          data-testid={"new-user-email"}
          value={email}
          placeholder="Podaj adres email..."
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onUserAdd();
            }
          }}
        />

        {email.length > 0 && (
          <Button
            type="button"
            variant={"ghost"}
            size={"icon"}
            data-testid={"clear-user-email"}
            aria-label={"Wyczyść email"}
            onClick={() => {
              setEmail("");
            }}
          >
            <XIcon aria-hidden="true" className={"size-4"} />
          </Button>
        )}
        <Button
          type="button"
          variant={"outline"}
          data-testid={"add-user"}
          onClick={onUserAdd}
        >
          Dodaj
        </Button>
      </div>
    </div>
  );
};

type UserProps = {
  email: string;
  avatarUrl?: string;
  role: UserRole;
  maxRole: UserRole;
  onRoleChange?: (role: UserRole) => void;
  onDelete?: () => void;
};

const USER_ROLES = [
  { value: "OWNER", label: "Właściciel" },
  { value: "ADMIN", label: "Administrator" },
  { value: "USER", label: "Użytkownik" },
];

const TeamMember: React.FC<UserProps> = ({
  email,
  avatarUrl,
  role,
  maxRole,
  onRoleChange,
  onDelete,
}) => {
  return (
    <div
      data-testid="team-member-row"
      data-email={email}
      className={
        "flex grow items-center bg-card text-card-foreground border border-border w-full gap-2.5 min-h-10 p-1.5 rounded-md [line-break:anywhere]"
      }
    >
      <UserAvatar size={"sm"} avatarUrl={avatarUrl} name={email} />

      <span className={"grow"}>{email}</span>

      <Select
        value={role}
        onValueChange={onRoleChange}
        itemToStringLabel={(role) =>
          USER_ROLES.find((r) => r.value === role)?.label || role
        }
      >
        <SelectTrigger
          disabled={!onRoleChange}
          aria-label={"Rola"}
          data-testid="member-role-select"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {USER_ROLES.map((role) => (
            <SelectItem
              key={role.value}
              value={role.value}
              disabled={hasHigherRole(maxRole, role.value as UserRole)}
            >
              {role.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {!!onDelete && (
        <Button
          data-testid={"remove-user"}
          aria-label={"Usuń członka"}
          size={"icon"}
          onClick={onDelete}
          variant={"destructive"}
        >
          <XIcon aria-hidden="true" className={"size-4"} />
        </Button>
      )}
    </div>
  );
};

const ROLES_HIERARCHY: UserRole[] = ["OWNER", "ADMIN", "USER"];
const hasHigherRole = (first: UserRole, second: UserRole): boolean => {
  const firstIndex = ROLES_HIERARCHY.indexOf(first);
  const secondIndex = ROLES_HIERARCHY.indexOf(second);

  if (firstIndex === -1 || secondIndex === -1) {
    throw new Error(`Unknown role: ${firstIndex === -1 ? first : second}`);
  }

  return firstIndex > secondIndex;
};
