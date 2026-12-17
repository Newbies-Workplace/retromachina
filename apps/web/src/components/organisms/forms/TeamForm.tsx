import { FlameIcon } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { InviteResponse } from "shared/model/invite/Invite.response";
import type { TeamRequest } from "shared/model/team/team.request";
import { TeamResponse } from "shared/model/team/team.response";
import { UserInTeamResponse } from "shared/model/user/user.response";
import {
  PageCardContent,
  PageCardHeader,
} from "@/components/molecules/page_card/PageCard";
import { TeamMemberPicker } from "@/components/molecules/team_member_picker/TeamMemberPicker";
import { TeamInviteLinkInput } from "@/components/organisms/forms/TeamInviteLinkInput";
import { WarmupLinksForm } from "@/components/organisms/forms/WarmupLinksForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface TeamFormProps {
  team: TeamResponse | null;
  users?: UserInTeamResponse[];
  invites?: InviteResponse[];
  onSubmit: (team: TeamRequest) => void;
  onDelete?: () => void;
  deletable?: boolean;
}

export const TeamForm: React.FC<TeamFormProps> = ({
  team,
  onSubmit,
  onDelete,
  deletable,
}) => {
  const [name, setName] = useState<string>(team?.name || "");
  const [inviteKey, setInviteKey] = useState<string | undefined>(
    team?.invite_key || "",
  );

  const onSubmitClick = () => {
    onSubmit({
      name: name,
      invite_key: inviteKey && inviteKey.length > 0 ? inviteKey : undefined,
    });
  };

  return (
    <>
      <PageCardHeader>
        {team ? "Zarządzanie zespołem" : "Stworz nowy zespół"}
      </PageCardHeader>

      <PageCardContent className={"grow justify-between"}>
        <div className={"flex flex-col gap-1.5"}>
          <label htmlFor="team-name" className={"font-semibold"}>
            Nazwa zespołu
          </label>
          <Input
            id="team-name"
            data-testid={"team-name"}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={"Nazwa zespołu"}
          />
        </div>

        <TeamInviteLinkInput
          inviteKey={inviteKey}
          setInviteKey={(key) => {
            setInviteKey(key);
          }}
        />
        {!team && (
          <p className={"text-sm text-muted-foreground"}>
            Link zacznie działać po zapisaniu zespołu.
          </p>
        )}

        {team && (
          <>
            <div className={"flex flex-col gap-1.5"}>
              <h2 className={"font-semibold"}>Członkowie</h2>
              <TeamMemberPicker teamId={team.id} />
            </div>
            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className={"self-start"}
                  >
                    <FlameIcon aria-hidden="true" className={"size-4"} />
                    Zarządzaj rozgrzewkami
                  </Button>
                }
              />
              <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Rozgrzewki</DialogTitle>
                  <DialogDescription>
                    Własne pozycje są dodawane do domyślnej listy rozgrzewek.
                  </DialogDescription>
                </DialogHeader>
                <WarmupLinksForm teamId={team.id} />
              </DialogContent>
            </Dialog>
          </>
        )}

        <div className={"mt-auto flex w-full justify-end"}>
          <Button data-testid={"save-team"} onClick={onSubmitClick}>
            Zapisz
          </Button>
        </div>

        {deletable && (
          <section
            aria-labelledby="team-danger-zone"
            className={
              "flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-dashed border-destructive/60 p-3"
            }
          >
            <div className={"flex flex-col"}>
              <h2 id="team-danger-zone" className={"font-semibold"}>
                Strefa niebezpieczna
              </h2>
              <p className={"text-sm text-muted-foreground"}>
                Tej operacji nie da się cofnąć.
              </p>
            </div>
            <Button
              data-testid={"remove-team"}
              variant={"destructive"}
              onClick={onDelete}
            >
              Usuń zespół
            </Button>
          </section>
        )}
      </PageCardContent>
    </>
  );
};
