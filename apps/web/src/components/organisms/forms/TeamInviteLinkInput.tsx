import { RefreshCwIcon, TrashIcon } from "lucide-react";
import type React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useConfirm } from "@/context/confirm/ConfirmContext.hook";
import { uuidv4 } from "@/lib/uuid";

type TeamInviteLinkInputProps = {
  inviteKey: string | undefined;
  setInviteKey: (inviteKey: string | undefined) => void;
};

export const TeamInviteLinkInput: React.FC<TeamInviteLinkInputProps> = ({
  inviteKey,
  setInviteKey,
}) => {
  const { showConfirm } = useConfirm();

  const onGenerateInviteLinkPress = async () => {
    const newInviteKey = uuidv4();

    setInviteKey(newInviteKey);
  };

  const onRegenerateInviteLinkPress = async () => {
    showConfirm({
      title: "Czy na pewno chcesz wygenerować nowy link?",
      content: "Stary link z zaproszeniem przestanie być ważny",
      onConfirmed: () => {
        onGenerateInviteLinkPress();
      },
    });
  };

  const onDeleteInviteLinkPress = async () => {
    showConfirm({
      title: "Czy na pewno chcesz usunąć link?",
      content: "Zaproszenie nie będzie już dostępne",
      onConfirmed: () => {
        setInviteKey(undefined);
      },
    });
  };

  const onCopyInviteLinkPress = () => {
    if (inviteKey) {
      navigator.clipboard
        .writeText(`${window.location.origin}/invitation/${inviteKey}`)
        .then(() => {
          toast.success("Link skopiowano do schowka");
        });
    }
  };

  return (
    <div>
      <h2 className={"mb-1.5 font-semibold"}>Link do zaproszenia</h2>

      <div className={"flex flex-row gap-2 items-center"}>
        <Input
          data-testid="invitation-link"
          readOnly
          value={
            inviteKey ? `${window.location.origin}/invitation/${inviteKey}` : ""
          }
        />
        {inviteKey ? (
          <>
            <Button
              data-testid="copy-invitation-link"
              onClick={onCopyInviteLinkPress}
            >
              Skopiuj
            </Button>
            <Button
              data-testid="regenerate-invitation-link"
              size={"icon"}
              variant={"destructive"}
              onClick={onRegenerateInviteLinkPress}
            >
              <RefreshCwIcon className={"size-4"} />
            </Button>
            <Button
              data-testid="remove-invitation-link"
              size={"icon"}
              variant={"destructive"}
              onClick={onDeleteInviteLinkPress}
            >
              <TrashIcon className={"size-4"} />
            </Button>
          </>
        ) : (
          <Button
            data-testid="generate-invitation-link"
            onClick={onGenerateInviteLinkPress}
          >
            Wygeneruj
          </Button>
        )}
      </div>
    </div>
  );
};
