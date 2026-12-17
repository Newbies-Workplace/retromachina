import dayjs from "dayjs";
import { CheckIcon, XIcon } from "lucide-react";
import React, { createRef, useCallback, useEffect, useState } from "react";
import timerEndSound from "@/assets/sounds/timer-end.wav";
import { Timer } from "@/components/molecules/timer/Timer";
import { NavbarAction } from "@/components/organisms/navbar/NavbarAction";
import { Button } from "@/components/ui/button";
import { useRetro } from "@/context/retro/RetroContext.hook";
import { useAudio } from "@/hooks/useAudio";
import useClickOutside from "@/hooks/useClickOutside";
import { useTeamRole } from "@/hooks/useTeamRole";

const SERVER_TIMER_DELAY_SECONDS = 1;

export const RetroTimer: React.FC = () => {
  const [isTimerDialogOpen, setDialogTimerOpen] = useState(false);

  const closeTimer = useCallback(() => setDialogTimerOpen(false), []);

  const { timerEnds, teamId, setTimer } = useRetro();
  const { isAdmin } = useTeamRole(teamId!);
  const { playAudio } = useAudio();

  const onQuickAddTime = () => {
    const currentOrEndTime = timerEnds ? dayjs(timerEnds) : dayjs();

    const targetTime = (
      currentOrEndTime.isBefore(dayjs()) ? dayjs() : currentOrEndTime
    )
      .add(30, "s")
      .add(SERVER_TIMER_DELAY_SECONDS, "s")
      .valueOf();

    setTimer(targetTime);
  };

  const onSetTimer = (time: number | null) => {
    if (time !== null) {
      setTimer(
        dayjs().add(time, "s").add(SERVER_TIMER_DELAY_SECONDS, "s").valueOf(),
      );
    } else {
      setTimer(null);
    }
    closeTimer();
  };

  const onTimerEnd = useCallback(() => {
    playAudio(timerEndSound)
      .then(() => new Promise((resolve) => setTimeout(resolve, 150)))
      .then(() => playAudio(timerEndSound))
      .then(() => new Promise((resolve) => setTimeout(resolve, 150)))
      .then(() => playAudio(timerEndSound));
  }, [playAudio]);

  return (
    <NavbarAction>
      {isAdmin && (
        <Button
          onClick={onQuickAddTime}
          size={"icon"}
          aria-label={"Dodaj 30 sekund"}
          data-testid="timer-add-30"
        >
          +30
        </Button>
      )}

      <Timer
        timerEnds={timerEnds}
        onClick={isAdmin ? () => setDialogTimerOpen(true) : undefined}
        onTimerEnd={onTimerEnd}
      />

      {isAdmin && (
        <Button
          onClick={() => {
            onSetTimer(null);
          }}
          size={"icon"}
          variant={"destructive"}
          aria-label={"Wyczyść timer"}
          data-testid="timer-clear"
        >
          <XIcon className={"size-4"} />
        </Button>
      )}

      {isTimerDialogOpen && (
        <TimerSetModal onDismiss={closeTimer} onTimeSet={onSetTimer} />
      )}
    </NavbarAction>
  );
};

type TimerInputType = "min" | "sec";

const TimerSetModal: React.FC<{
  onDismiss: () => void;
  onTimeSet: (time: number | null) => void;
}> = ({ onDismiss, onTimeSet }) => {
  const minInputRef = createRef<HTMLInputElement>();
  const secInputRef = createRef<HTMLInputElement>();

  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("00");

  const timePopover = createRef<HTMLDivElement>();
  useClickOutside(timePopover, onDismiss);

  useEffect(() => {
    focusInput("min");
  }, []);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    input: TimerInputType,
  ) => {
    const value = e.target.value;

    // skip if value is not built with numbers
    if (!/^\d+$/.test(value) && value.length !== 0) {
      return;
    }

    if (input === "min") {
      setMinutes(value);

      if (value.length === 2) {
        focusInput("sec");
      }
    } else {
      setSeconds(value);
    }
  };

  const onSaveTimerClick = () => {
    const minutesNum = Number.parseInt(minutes || "0");
    const secondsNum = Number.parseInt(seconds || "0");

    const time = minutesNum * 60 + secondsNum;

    onTimeSet(time);
    onDismiss();
  };

  const focusInput = (type: TimerInputType) => {
    if (type === "min") {
      minInputRef.current?.select();
    } else {
      secInputRef.current?.select();
    }
  };

  return (
    <div
      className={
        "flex flex-col absolute top-12 z-40 rounded-xl border-2 border-accent bg-popover p-2 text-popover-foreground shadow-md gap-2"
      }
      ref={timePopover}
    >
      <div
        className={
          "flex items-center w-28 h-12 rounded-lg bg-display font-mono text-display-foreground text-3xl"
        }
      >
        <div className={"flex w-11 text-3xl items-center"}>
          <span
            className={
              "w-11 absolute text-3xl text-end select-none pointer-events-none"
            }
          >
            {"0".repeat(2 - minutes.length)}
            {"\u00A0".repeat(minutes.length)}
          </span>
          <input
            ref={minInputRef}
            aria-label="Minuty"
            data-testid="timer-minutes"
            maxLength={2}
            className={
              "flex w-11 h-full rounded-lg bg-transparent focus:outline-none text-end"
            }
            value={minutes.toString()}
            placeholder={"0"}
            onChange={(e) => onChange(e, "min")}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                (e.key === "ArrowRight" &&
                  minInputRef.current?.selectionStart ===
                    minInputRef.current?.value.length)
              ) {
                e.preventDefault();
                focusInput("sec");
              }
            }}
          />
        </div>
        :
        <div className={"flex w-11 text-3xl items-center"}>
          <span
            className={
              "w-9 absolute text-3xl text-end select-none pointer-events-none "
            }
          >
            {"0".repeat(2 - seconds.length)}
            {"\u00A0".repeat(seconds.length)}
          </span>
          <input
            ref={secInputRef}
            aria-label="Sekundy"
            data-testid="timer-seconds"
            maxLength={2}
            className={
              "flex w-9 h-full rounded-lg bg-transparent focus:outline-none text-end"
            }
            value={seconds.toString()}
            placeholder={"00"}
            onChange={(e) => onChange(e, "sec")}
            onKeyDown={(e) => {
              if (
                e.key === "ArrowLeft" &&
                secInputRef.current?.selectionEnd === 0
              ) {
                e.preventDefault();
                focusInput("min");
              }

              if (e.key === "Enter") {
                onSaveTimerClick();
              }
            }}
          />
        </div>
      </div>

      <Button
        size="sm"
        onClick={onSaveTimerClick}
        className={"w-full"}
        aria-label="Ustaw timer"
        data-testid="timer-save"
      >
        <CheckIcon className={"size-6"} />
      </Button>
    </div>
  );
};
