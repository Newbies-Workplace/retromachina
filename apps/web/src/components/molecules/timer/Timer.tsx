import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import React, { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

dayjs.extend(duration);

interface TimerProps {
  onClick?: () => void;
  onTimerEnd?: () => void;
  timerEnds: number | null;
}

type TimerVariant = "default" | "expires" | "end";

export const Timer: React.FC<TimerProps> = ({
  onClick,
  onTimerEnd,
  timerEnds,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  let variant: TimerVariant = "default";

  let timeText = timerEnds
    ? dayjs.duration(secondsLeft, "s").format("m:ss")
    : "--:--";

  if (timerEnds === null) {
    variant = "default";
    timeText = "--:--";
  } else if (secondsLeft <= 0) {
    variant = "end";
    timeText = "0:00";
  } else if (secondsLeft <= 10) {
    variant = "expires";
  }

  useEffect(() => {
    const setTimer = () => {
      if (timerEnds !== null) {
        const secondsLeft = Math.floor((timerEnds - dayjs().valueOf()) / 1000);

        if (secondsLeft === 0) {
          onTimerEnd?.();
        }

        setSecondsLeft(secondsLeft);
      }
    };

    setTimer();
    const counter = setInterval(() => {
      setTimer();
    }, 1000);

    return () => {
      clearInterval(counter);
    };
  }, [timerEnds, onTimerEnd]);

  const className = cn(
    // Tape counter: dark display with mono digits.
    "flex items-center justify-center h-9 w-25 rounded-lg bg-display font-mono text-xl font-semibold tabular-nums text-display-foreground shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] select-none",
    variant === "expires" && "text-[#ff8a5c] animate-timer-blink",
    variant === "end" && "bg-destructive text-destructive-foreground",
    onClick &&
      "cursor-pointer hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  );

  if (onClick) {
    return (
      <button
        type={"button"}
        className={className}
        data-testid="timer-display"
        aria-label={`Timer ${timeText}, ustaw czas`}
        onClick={onClick}
      >
        {timeText}
      </button>
    );
  }

  return (
    <div className={className} data-testid="timer-display">
      {timeText}
    </div>
  );
};
