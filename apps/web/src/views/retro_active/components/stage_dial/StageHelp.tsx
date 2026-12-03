import { CircleHelpIcon } from "lucide-react";
import type React from "react";
import { useId, useState } from "react";
import type { RoomState } from "shared/model/retro/retro.events";
import { cn } from "@/lib/utils";
import { RETRO_STAGES } from "./stages";

interface StageHelpProps {
  roomState: RoomState;
  className?: string;
}

/**
 * Tab attached to the side of the retro toolbar. Hovering, focusing or
 * clicking it slides out a short help for the current stage.
 */
export const StageHelp: React.FC<StageHelpProps> = ({
  roomState,
  className,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const panelId = useId();
  const stage = RETRO_STAGES.find((s) => s.state === roomState);

  if (!stage) return null;

  return (
    <div
      className={cn("pointer-events-auto flex items-end", className)}
      data-testid="stage-help-root"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPinned(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinned(false);
          setHovered(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        data-testid="stage-help"
        onClick={() => setPinned((value) => !value)}
        className={
          "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full max-sm:w-11 max-sm:px-0 border-2 border-walnut-deep bg-walnut px-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-walnut-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        }
      >
        <CircleHelpIcon aria-hidden="true" className={"size-5"} />
        <span className={"max-sm:sr-only"}>{stage.name}</span>
      </button>

      <section
        id={panelId}
        aria-label={`Pomoc: ${stage.name}`}
        data-testid="stage-help-content"
        hidden={!open}
        className={
          "absolute bottom-full left-0 mb-2 w-[min(360px,calc(100vw-16px))] animate-in fade-in-0 slide-in-from-bottom-2 rounded-xl border-2 border-walnut-deep bg-popover p-4 text-popover-foreground shadow-lg duration-150 motion-reduce:animate-none"
        }
      >
        <h2 className={"m-0 mb-2 text-base font-semibold"}>{stage.name}</h2>
        <dl className={"m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm"}>
          <dt className={"font-semibold"}>Ty</dt>
          <dd className={"m-0"}>{stage.you}</dd>
          <dt className={"font-semibold"}>Prowadzący</dt>
          <dd className={"m-0"}>{stage.facilitator}</dd>
          <dt className={"font-semibold"}>Wskazówka</dt>
          <dd className={"m-0"}>{stage.tip}</dd>
        </dl>
      </section>
    </div>
  );
};
