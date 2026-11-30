import type React from "react";
import { Backdrop } from "@/components/molecules/backdrop/Backdrop";
import { Button } from "@/components/ui/button";

export interface ConfirmDialogProps {
  title: string;
  content: string;
  onConfirmed: () => void;
  onDismiss?: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  title,
  content,
  onConfirmed,
  onDismiss,
}) => {
  return (
    <Backdrop onDismiss={onDismiss}>
      <div
        role={"alertdialog"}
        aria-modal
        aria-labelledby={"confirm-dialog-title"}
        className={
          "flex w-[min(500px,calc(100vw-32px))] min-h-35 flex-col overflow-hidden rounded-xl border-2 border-walnut-deep bg-card text-card-foreground shadow-md"
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div
          id={"confirm-dialog-title"}
          className={
            "bg-linear-to-b from-walnut to-walnut-deep p-4 text-lg font-semibold text-secondary-foreground"
          }
        >
          {title}
        </div>

        <div className={"flex p-4"}>{content}</div>

        <div className={"mt-auto flex items-center justify-end gap-3 p-4 pt-0"}>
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
        </div>
      </div>
    </Backdrop>
  );
};
