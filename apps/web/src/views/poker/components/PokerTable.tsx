import { XIcon } from "lucide-react";
import type React from "react";
import type { ActivePokerUser } from "shared/model/poker/poker.events";
import { Button } from "@/components/ui/button";
import { PokerPlayer } from "@/views/poker/components/PokerPlayer";

type PokerTableProps = {
  users: ActivePokerUser[];
  currentUserId?: string;
  cardsRevealed: boolean;
  onRevealCards: () => void;
  onClearTable: () => void;
};

const tableEdgeCenterY = 76;
const playerPositionRadiusX = 43;
const playerPositionRadiusY = 48;

export const PokerTable: React.FC<PokerTableProps> = ({
  users,
  currentUserId,
  cardsRevealed,
  onRevealCards,
  onClearTable,
}) => {
  const otherUsers = users.filter((activeUser) => {
    return activeUser.userId !== currentUserId;
  });
  const currentUser = users.find((activeUser) => {
    return activeUser.userId === currentUserId;
  });

  return (
    <section
      className="pointer-events-none relative mx-auto aspect-[4/3] h-auto max-h-full w-full max-w-3xl"
      aria-label="Stół pokera"
    >
      <div className="-translate-x-1/2 absolute top-[32%] left-1/2 flex h-[46%] w-[78%] items-center justify-center overflow-hidden rounded-b-xl border-2 border-border bg-card shadow-lg [border-top-left-radius:50%_100%] [border-top-right-radius:50%_100%]">
        <div
          className="absolute inset-0 opacity-80 bg-card"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center gap-3">
          {cardsRevealed && <PokerResult users={users} />}
          <div className="flex items-center gap-3">
            <Button
              className="pointer-events-auto h-11 px-5 text-base"
              size="lg"
              onClick={onRevealCards}
            >
              Odkryj karty
            </Button>
            <Button
              className="pointer-events-auto size-11 rounded-full"
              variant="destructive"
              size="icon-lg"
              onClick={onClearTable}
            >
              <XIcon />
              <span className="sr-only">Wyczyść stół</span>
            </Button>
          </div>
        </div>
      </div>

      {otherUsers.map((activeUser, index) => {
        const angle = getOtherPlayerAngle(index, otherUsers.length);
        const left = 50 + Math.cos(angle) * playerPositionRadiusX;
        const top = tableEdgeCenterY + Math.sin(angle) * playerPositionRadiusY;

        return (
          <PokerPlayer
            key={activeUser.userId}
            user={activeUser}
            cardsRevealed={cardsRevealed}
            cardSide={left < 50 ? "left" : "right"}
            className="-translate-x-1/2 -translate-y-1/2 absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
          />
        );
      })}

      {currentUser && (
        <PokerPlayer
          user={currentUser}
          cardsRevealed={cardsRevealed}
          className="-translate-x-1/2 -translate-y-1/2 absolute"
          style={{
            left: "50%",
            top: "84%",
          }}
        />
      )}
    </section>
  );
};

const summarizeVotes = (cards: string[]) => {
  if (cards.length === 0) return null;

  const counts = new Map<string, number>();
  for (const card of cards) counts.set(card, (counts.get(card) ?? 0) + 1);
  const [topCard, topCount] = [...counts.entries()].sort(
    (a, b) => b[1] - a[1],
  )[0];
  const numbers = cards
    .map((card) => Number(card.replace(",", ".")))
    .filter((value) => Number.isFinite(value));
  const average =
    numbers.length > 0
      ? numbers.reduce((sum, value) => sum + value, 0) / numbers.length
      : null;

  return {
    agreed: counts.size === 1,
    topCard,
    topCount,
    total: cards.length,
    average,
  };
};

const PokerResult: React.FC<{ users: ActivePokerUser[] }> = ({ users }) => {
  const summary = summarizeVotes(
    users.flatMap((user) => (user.revealedCard ? [user.revealedCard] : [])),
  );

  if (!summary) {
    return (
      <p className="text-sm text-muted-foreground" data-testid="poker-result">
        Nikt nie wybrał karty.
      </p>
    );
  }

  return (
    <output
      aria-live="polite"
      data-testid="poker-result"
      className="flex flex-col items-center rounded-lg bg-display px-4 py-2 font-mono text-display-foreground"
    >
      <span className="text-lg font-semibold">
        {summary.agreed
          ? `Zgoda: ${summary.topCard}`
          : `Najczęściej: ${summary.topCard} (${summary.topCount}/${summary.total})`}
      </span>
      {summary.average !== null && !summary.agreed && (
        <span className="text-sm">
          Średnia:{" "}
          {summary.average.toLocaleString("pl-PL", {
            maximumFractionDigits: 1,
          })}
        </span>
      )}
    </output>
  );
};

const getOtherPlayerAngle = (index: number, playersCount: number) => {
  if (playersCount <= 1) return -Math.PI / 2;

  const upperArcStart = -Math.PI * 0.9;
  const upperArcEnd = -Math.PI * 0.1;
  const step = (upperArcEnd - upperArcStart) / (playersCount - 1);

  return upperArcStart + step * index;
};
