import { Retrospective } from "generated/prisma/client";
import { RetroResponse, RetroStats } from "shared/model/retro/retro.response";

type SnapshotCounts = {
  cards?: { authorId?: string; parentCardId?: string | null }[];
  votes?: unknown[];
};

const toRetroStats = (roomState: unknown): RetroStats | null => {
  if (!roomState || typeof roomState !== "object") return null;

  const { cards, votes } = roomState as SnapshotCounts;
  if (!Array.isArray(cards)) return null;

  return {
    cards: cards.length,
    topics: cards.filter((card) => !card.parentCardId).length,
    votes: Array.isArray(votes) ? votes.length : 0,
    authors: new Set(cards.map((card) => card.authorId).filter(Boolean)).size,
  };
};

export const toRetroResponse = (retro: Retrospective): RetroResponse => {
  return {
    id: retro.id,
    team_id: retro.team_id,
    date: retro.date,
    is_running: retro.is_running,
    stats: toRetroStats(retro.room_state),
  };
};
