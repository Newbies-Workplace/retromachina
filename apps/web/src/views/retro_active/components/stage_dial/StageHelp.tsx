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
 * Drawer tucked behind the top edge of the retro toolbar: only its tab shows
 * until hover, keyboard focus or a click slides the help for the current
 * stage up out of the toolbar. Place it with `absolute bottom-full` on a
 * wrapper around the toolbar.
 */
export const StageHelp: React.FC<StageHelpProps> = ({
  roomState,
  className,
}) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || focused || pinned;
  const panelId = useId();
  const stage = RETRO_STAGES.find((s) => s.state === roomState);

  if (!stage) return null;

  const close = () => {
    setPinned(false);
    setHovered(false);
    setFocused(false);
  };

  return (
    <div
      className={cn(
        "pointer-events-none w-[min(360px,calc(100vw-16px))] overflow-hidden",
        className,
      )}
      data-testid="stage-help-root"
      data-open={open}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPinned(false);
          setFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      {/* The tab and the panel slide together; while closed the panel sits
          below the clip edge (the toolbar's top), so only the tab shows. */}
      <div
        className={cn(
          "flex flex-col items-start transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open ? "translate-y-0" : "translate-y-[calc(100%-2rem)]",
        )}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          data-testid="stage-help"
          onClick={() => setPinned((value) => !value)}
          className={
            "pointer-events-auto flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-t-lg border-2 border-b-0 border-walnut-deep bg-walnut px-3 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-walnut-deep aria-expanded:bg-walnut-deep focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
          }
        >
          <CircleHelpIcon aria-hidden="true" className={"size-4"} />
          <span>{stage.name}</span>
        </button>

        <section
          id={panelId}
          aria-label={`Pomoc: ${stage.name}`}
          data-testid="stage-help-content"
          inert={!open}
          className={cn(
            "w-full rounded-tr-xl border-2 border-b-0 border-walnut-deep bg-popover p-4 text-popover-foreground transition-shadow duration-300",
            open && "pointer-events-auto shadow-lg",
          )}
        >
          <h2 className={"m-0 mb-2 text-base font-semibold"}>{stage.name}</h2>
          <dl
            className={"m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm"}
          >
            <dt className={"font-semibold"}>Ty</dt>
            <dd className={"m-0"}>{stage.you}</dd>
            <dt className={"font-semibold"}>Prowadzący</dt>
            <dd className={"m-0"}>{stage.facilitator}</dd>
            <dt className={"font-semibold"}>Wskazówka</dt>
            <dd className={"m-0"}>{stage.tip}</dd>
          </dl>
        </section>
      </div>
    </div>
  );
};
