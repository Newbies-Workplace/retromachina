import type React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface ConfirmDialogProps {
  title: string;
  content: string;
  onConfirmed: () => void;
  onDismiss?: () => void;
}

/** Yes/No question on top of the shared dialog: "Tak" is the primary action. */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  title,
  content,
  onConfirmed,
  onDismiss,
}) => {
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onDismiss?.();
      }}
    >
      <DialogContent
        role={"alertdialog"}
        showCloseButton={false}
        className={"sm:max-w-md"}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <p className={"m-0 text-base"}>{content}</p>

        <DialogFooter className={"bg-transparent border-t-0 pt-0"}>
          <Button
            data-testid={"confirm-dialog-no"}
            className={"min-w-24"}
            variant={"outline"}
            size={"lg"}
            onClick={onDismiss}
          >
            Nie
          </Button>

          <Button
            data-testid={"confirm-dialog-yes"}
            className={"min-w-24"}
            size={"lg"}
            autoFocus
            onClick={onConfirmed}
          >
            Tak
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
