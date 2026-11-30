export interface RetroStats {
  /** All cards written during reflection. */
  cards: number;
  /** Topics after grouping (cards without a parent). */
  topics: number;
  votes: number;
  /** People who wrote at least one card. */
  authors: number;
}

export interface RetroResponse {
  id: string;
  team_id: string;
  date: Date;
  is_running: boolean;
  /** Counts from the saved room; null when the room state is missing. */
  stats: RetroStats | null;
}
