import { Retrospective } from "generated/prisma/client";
import { toRetroResponse } from "./retro.converter";

const retro = (room_state: unknown): Retrospective =>
  ({
    id: "retro",
    team_id: "team",
    date: new Date("2026-11-30T10:00:00Z"),
    is_running: false,
    room_state,
  }) as Retrospective;

describe("toRetroResponse", () => {
  it("counts cards, topics, votes and authors from the saved room", () => {
    const response = toRetroResponse(
      retro({
        cards: [
          { id: "a", authorId: "u1", parentCardId: null },
          { id: "b", authorId: "u2", parentCardId: "a" },
          { id: "c", authorId: "u1", parentCardId: null },
        ],
        votes: [{}, {}, {}, {}],
      }),
    );

    expect(response.stats).toEqual({
      cards: 3,
      topics: 2,
      votes: 4,
      authors: 2,
    });
  });

  it("returns no stats when the room state is missing or malformed", () => {
    expect(toRetroResponse(retro(null)).stats).toBeNull();
    expect(toRetroResponse(retro({ cards: "nope" })).stats).toBeNull();
  });
});
