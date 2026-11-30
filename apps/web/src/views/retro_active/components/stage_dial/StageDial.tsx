import { Popover } from "@base-ui/react/popover";
import { CircleHelpIcon } from "lucide-react";
import type React from "react";
import type { RoomState } from "shared/model/retro/retro.events";
import { cn } from "@/lib/utils";

/** Width of one stage on the scale; the needle always sits in the middle. */
const STAGE_WIDTH = 128;

type StageInfo = {
  state: RoomState;
  name: string;
  you: string;
  facilitator: string;
  tip: string;
};

export const RETRO_STAGES: StageInfo[] = [
  {
    state: "warmup",
    name: "Rozgrzewka",
    you: "Kręcimy kołem i gramy w wylosowaną grę na rozluźnienie.",
    facilitator:
      "Uruchamia losowanie, wkleja link do pokoju gry i przechodzi do retro.",
    tip: "Rozgrzewkę można pominąć przy tworzeniu retrospektywy.",
  },
  {
    state: "reflection",
    name: "Refleksja",
    you: "Zapisz swoje obserwacje w kolumnach. Reszta zespołu widzi tylko ich liczbę.",
    facilitator:
      "Pilnuje czasu i przechodzi dalej, gdy pasek gotowości jest pełny.",
    tip: "Enter zapisuje kartę. Pomysły ze sprintu czekają we Wrzutkach.",
  },
  {
    state: "group",
    name: "Grupowanie",
    you: "Połącz karty o tym samym temacie: przeciągnij jedną na drugą.",
    facilitator: "Może przestawiać karty całego zespołu i kolejność kolumn.",
    tip: "Upuść kartę obok grupy, żeby ją z niej wyjąć.",
  },
  {
    state: "vote",
    name: "Głosowanie",
    you: "Rozdaj swoje głosy na tematy, o których chcesz porozmawiać.",
    facilitator: "Ustala limit głosów przyciskiem z kciukiem w toolbarze.",
    tip: "Na jeden temat możesz oddać kilka głosów.",
  },
  {
    state: "discuss",
    name: "Dyskusja",
    you: "Rozmawiamy o tematach od najwyżej ocenionych i zapisujemy action pointy.",
    facilitator: "Przełącza tematy strzałkami i kończy retro flagą.",
    tip: "Kliknij avatar na action poincie, żeby wybrać właściciela.",
  },
];

interface StageDialProps {
  roomState: RoomState;
  hasWarmup: boolean;
  className?: string;
}

/**
 * Radio-dial stage indicator: the needle stays centred and the scale with the
 * stage names slides under it, so the component works at any width (narrow
 * screens simply show fewer neighbouring stages).
 */
export const StageDial: React.FC<StageDialProps> = ({
  roomState,
  hasWarmup,
  className,
}) => {
  const stages = RETRO_STAGES.filter(
    (stage) => hasWarmup || stage.state !== "warmup",
  );
  const index = Math.max(
    0,
    stages.findIndex((stage) => stage.state === roomState),
  );
  const current = stages[index];

  return (
    <div
      className={cn("flex w-full min-w-0 items-center gap-2", className)}
      data-testid="stage-dial"
    >
      <div
        className={
          "relative h-10 min-w-0 flex-1 overflow-hidden rounded-lg bg-display shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]"
        }
      >
        <ol
          aria-label="Etapy retrospektywy"
          className={
            "absolute inset-y-0 left-1/2 m-0 flex list-none p-0 transition-transform duration-500 ease-[cubic-bezier(.4,1.4,.5,1)] motion-reduce:transition-none bg-[repeating-linear-gradient(90deg,rgba(205,184,152,0.3)_0_1px,transparent_1px_12.8px)] bg-[length:100%_6px] bg-bottom bg-no-repeat"
          }
          style={{
            transform: `translateX(${-(index * STAGE_WIDTH + STAGE_WIDTH / 2)}px)`,
          }}
        >
          {stages.map((stage, i) => (
            <li
              key={stage.state}
              aria-current={i === index ? "step" : undefined}
              className={cn(
                "relative flex shrink-0 justify-center pt-2 text-sm whitespace-nowrap after:absolute after:bottom-0 after:left-1/2 after:h-3 after:w-0.5 after:bg-[#cdb898aa]",
                i === index && "font-semibold text-display-foreground",
                i < index && "text-[#9fd8c6]",
                i > index && "text-[#cdb898]",
              )}
              style={{ width: STAGE_WIDTH }}
            >
              {i < index && <span aria-hidden>✓&nbsp;</span>}
              {stage.name}
            </li>
          ))}
        </ol>
        <span
          aria-hidden
          className={
            "pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-linear-to-r from-display to-transparent"
          }
        />
        <span
          aria-hidden
          className={
            "pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-linear-to-l from-display to-transparent"
          }
        />
        <span
          aria-hidden
          className={
            "pointer-events-none absolute inset-y-1 left-1/2 w-[3px] -translate-x-1/2 rounded-sm bg-[#ff6a3d] shadow-[0_0_8px_#ff6a3d]"
          }
        />
      </div>

      <span
        className={"shrink-0 font-mono text-xs text-secondary-foreground"}
        data-testid="stage-dial-step"
      >
        {index + 1}/{stages.length}
      </span>

      <Popover.Root>
        <Popover.Trigger
          aria-label={`Co robimy na etapie: ${current.name}?`}
          data-testid="stage-help"
          className={
            "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-secondary-foreground text-secondary-foreground transition-colors hover:bg-secondary-foreground hover:text-secondary focus-visible:outline-2 focus-visible:outline-ring data-[popup-open]:bg-secondary-foreground data-[popup-open]:text-secondary"
          }
        >
          <CircleHelpIcon className={"size-5"} />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner sideOffset={10} className={"isolate z-50"}>
            <Popover.Popup
              data-testid="stage-help-content"
              className={
                "w-[min(380px,calc(100vw-32px))] rounded-xl border-2 border-accent bg-popover p-4 text-popover-foreground shadow-md outline-none"
              }
            >
              <Popover.Title className={"m-0 text-lg font-semibold"}>
                {current.name}
              </Popover.Title>
              <p className={"mb-3 text-sm text-muted-foreground"}>
                Etap {index + 1} z {stages.length}
              </p>
              <dl
                className={
                  "m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm"
                }
              >
                <dt className={"font-semibold"}>Ty</dt>
                <dd className={"m-0"}>{current.you}</dd>
                <dt className={"font-semibold"}>Prowadzący</dt>
                <dd className={"m-0"}>{current.facilitator}</dd>
                <dt className={"font-semibold"}>Wskazówka</dt>
                <dd className={"m-0"}>{current.tip}</dd>
              </dl>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};
