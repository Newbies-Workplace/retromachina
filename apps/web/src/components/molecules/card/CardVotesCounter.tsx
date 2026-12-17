import { MinusIcon, PlusIcon } from "lucide-react";
import type React from "react";

import { cn } from "@/lib/utils";

interface CounterProps {
  className?: string;
  canIncrement: boolean;
  count: number;
  onIncrement(): void;
  onDecrement(): void;
}

const CardVotesCounter: React.FC<CounterProps> = ({
  count,
  canIncrement,
  onIncrement,
  onDecrement,
  className,
}) => {
  const onMinusClick = () => {
    if (count > 0) {
      onDecrement();
    }
  };

  const onPlusClick = () => {
    if (canIncrement) {
      onIncrement();
    }
  };

  const buttonClass =
    "flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-border bg-card text-foreground transition hover:border-accent focus-visible:outline-2 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:border-border";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1.5",
        className,
      )}
    >
      <button
        type={"button"}
        aria-label="Dodaj głos"
        aria-disabled={!canIncrement}
        data-testid="vote-add"
        onClick={onPlusClick}
        className={buttonClass}
      >
        <PlusIcon className={"size-4"} />
      </button>

      {/* The vote "sticker": mustard once you have voted on this topic. */}
      <span
        data-testid="vote-count"
        className={cn(
          "flex size-9 items-center justify-center rounded-full border-2 border-dashed border-border font-mono text-base font-semibold",
          count > 0 &&
            "border-solid border-accent bg-accent text-accent-foreground shadow-sm",
        )}
      >
        {count}
      </span>

      <button
        type={"button"}
        aria-label="Usuń głos"
        aria-disabled={count <= 0}
        data-testid="vote-remove"
        onClick={onMinusClick}
        className={buttonClass}
      >
        <MinusIcon className={"size-4"} />
      </button>
    </div>
  );
};
export default CardVotesCounter;
