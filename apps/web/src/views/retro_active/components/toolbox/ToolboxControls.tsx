import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  InboxIcon,
  ThumbsUpIcon,
} from "lucide-react";
import type { Ref } from "react";
import { useCallback, useRef, useState } from "react";
import { MAX_VOTES_PER_USER } from "shared/model/retro/retro.commands";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { useRetro } from "@/context/retro/RetroContext.hook";
import useClickOutside from "@/hooks/useClickOutside";
import { pluralText } from "@/lib/pluralText";
import { navigationLabels } from "../stage_dial/stages";
import { WarmupToolbarActions } from "./WarmupToolbarActions";

type RetroActions = ReturnType<typeof useRetro>;
type NavigationProps = Pick<
  RetroActions,
  | "warmup"
  | "startWarmupDraw"
  | "completeWarmup"
  | "nextRoomState"
  | "prevRoomState"
  | "roomState"
> & {
  isAdmin: boolean;
  isWarmup: boolean;
  nextDisabled: boolean;
  prevDisabled: boolean;
};
export function ToolboxNavigation({
  isAdmin,
  isWarmup,
  warmup,
  startWarmupDraw,
  completeWarmup,
  nextRoomState,
  prevRoomState,
  roomState,
  nextDisabled,
  prevDisabled,
}: NavigationProps) {
  const labels = navigationLabels(roomState);
  if (isWarmup) {
    if (isAdmin) {
      const canContinueWarmup =
        warmup?.status === "pending" || warmup?.status === "revealed";
      const continueWarmup = () => {
        if (warmup?.status === "pending") {
          startWarmupDraw();
        } else if (warmup?.status === "revealed") {
          completeWarmup();
        }
      };
      const continueWarmupLabel =
        warmup?.status === "pending"
          ? "Rozpocznij losowanie"
          : "Przejdź do retrospektywy";

      return (
        <div className="flex h-full justify-between gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  className="h-full min-w-10 shrink grow p-0"
                  aria-label="Poprzedni etap"
                  data-testid="prev-stage"
                  disabled
                />
              }
            >
              <ArrowLeftIcon className="size-6" />
            </TooltipTrigger>
            <TooltipContent>Poprzedni etap</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  className="h-full min-w-10 shrink grow p-0"
                  aria-label={continueWarmupLabel}
                  disabled={!canContinueWarmup}
                  onClick={continueWarmup}
                />
              }
            >
              <ArrowRightIcon className="size-6" />
            </TooltipTrigger>
            <TooltipContent>{continueWarmupLabel}</TooltipContent>
          </Tooltip>
        </div>
      );
    }
  } else if (isAdmin) {
    return (
      <div className="flex h-full justify-between gap-2">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                className="h-full min-w-10 shrink grow p-0"
                aria-label="Poprzedni etap"
                data-testid="prev-stage"
                disabled={prevDisabled}
                onClick={prevRoomState}
              />
            }
          >
            <ArrowLeftIcon className="size-6" />
          </TooltipTrigger>
          <TooltipContent>{labels.prev}</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                className="h-full min-w-10 shrink grow p-0"
                aria-label="Następny etap"
                data-testid="next-stage"
                disabled={nextDisabled}
                onClick={nextRoomState}
              />
            }
          >
            <ArrowRightIcon className="size-6" />
          </TooltipTrigger>
          <TooltipContent>{labels.next}</TooltipContent>
        </Tooltip>
      </div>
    );
  }
  return null;
}
export function ToolboxReadyControl({
  ready,
  setReady,
  readyPercentage,
}: Pick<RetroActions, "ready" | "setReady" | "readyPercentage">) {
  return (
    <div className="flex h-full flex-col justify-center gap-2">
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              className="grow w-full"
              aria-label={ready ? "Cofnij gotowość" : "Oznacz jako gotowy"}
              data-testid="ready-toggle"
              onClick={() => setReady(!ready)}
            />
          }
        >
          <CheckIcon className="size-6" />
        </TooltipTrigger>
        <TooltipContent>
          {ready ? "Cofnij gotowość" : "Oznacz jako gotowy"}
        </TooltipContent>
      </Tooltip>
      <Progress value={readyPercentage} />
    </div>
  );
}
export function ToolboxVoteControl({
  maxVotes,
  setMaxVotesAmount,
}: Pick<RetroActions, "maxVotes" | "setMaxVotesAmount">) {
  const [isVoteOpen, setOpenVote] = useState(false);
  const votePopover = useRef<HTMLDivElement>(null);
  const closeVote = useCallback(() => setOpenVote(false), []);
  useClickOutside(votePopover, closeVote);
  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              className="size-full"
              aria-label="Ustaw liczbę głosów"
              data-testid="vote-limit"
              onClick={() => setOpenVote(true)}
            />
          }
        >
          <ThumbsUpIcon />
        </TooltipTrigger>
        <TooltipContent>Ustaw liczbę głosów</TooltipContent>
      </Tooltip>
      {isVoteOpen && (
        <div
          className="absolute bottom-[calc(100%+1.5rem)] flex flex-col rounded-xl border-2 border-accent bg-popover p-2 text-popover-foreground shadow-md"
          ref={votePopover}
        >
          <div className="text-center text-sm">
            {pluralText(maxVotes, {
              one: "głos",
              few: "głosy",
              other: "głosów",
            })}{" "}
            na osobę
          </div>
          <div className="flex h-[30px] w-full justify-between gap-2 pt-1">
            <Button
              className="grow"
              size="sm"
              aria-label="Zmniejsz liczbę głosów"
              data-testid="vote-limit-decrease"
              onClick={() => maxVotes > 0 && setMaxVotesAmount(maxVotes - 1)}
            >
              -
            </Button>
            <div
              data-testid="vote-limit-value"
              className="flex h-[30px] min-w-[50px] items-center justify-center rounded bg-display font-mono text-display-foreground"
            >
              {maxVotes}
            </div>
            <Button
              className="grow"
              size="sm"
              aria-label="Zwiększ liczbę głosów"
              data-testid="vote-limit-increase"
              disabled={maxVotes >= MAX_VOTES_PER_USER}
              onClick={() =>
                maxVotes < MAX_VOTES_PER_USER && setMaxVotesAmount(maxVotes + 1)
              }
            >
              +
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

interface SecondaryActionProps
  extends Pick<RetroActions, "roomState" | "maxVotes" | "setMaxVotesAmount"> {
  isWarmup: boolean;
  isAdmin: boolean;
  warmupUrl: string | undefined;
  onOpenWarmupLink: () => void;
  shelfButtonRef: Ref<HTMLButtonElement>;
  onOpenShelf: () => void;
  reflectionCardsCount: number;
}
export function ToolboxSecondaryAction({
  isWarmup,
  roomState,
  isAdmin,
  warmupUrl,
  onOpenWarmupLink,
  shelfButtonRef,
  onOpenShelf,
  reflectionCardsCount,
  maxVotes,
  setMaxVotesAmount,
}: SecondaryActionProps) {
  if (isWarmup) {
    return (
      <WarmupToolbarActions
        action="open"
        destination={warmupUrl}
        enabled={Boolean(warmupUrl)}
        onClick={onOpenWarmupLink}
      />
    );
  } else if (roomState === "reflection") {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              ref={shelfButtonRef}
              className="relative flex size-full flex-col items-center justify-center gap-1 border-2 border-accent border-dashed bg-note px-1 text-xs text-foreground hover:bg-accent/30 sm:text-sm"
              aria-label={
                reflectionCardsCount > 0
                  ? `Otwórz wrzutki (${reflectionCardsCount})`
                  : "Otwórz wrzutki"
              }
              data-testid="open-shelf"
              onClick={onOpenShelf}
            />
          }
        >
          <InboxIcon className="size-5" />
          Wrzutki
          {reflectionCardsCount > 0 && (
            <span className="absolute -top-2 -right-2 grid min-w-5 place-items-center rounded-full bg-destructive px-1 font-mono text-destructive-foreground text-xs leading-5">
              {reflectionCardsCount}
            </span>
          )}
        </TooltipTrigger>
        <TooltipContent>
          Twoje karty odłożone na później. Przeciągnij je na tablicę.
        </TooltipContent>
      </Tooltip>
    );
  } else if (roomState === "vote" && isAdmin) {
    return (
      <ToolboxVoteControl
        maxVotes={maxVotes}
        setMaxVotesAmount={setMaxVotesAmount}
      />
    );
  }
  return null;
}
