import {
  Card,
  CardActions,
  CardAuthor,
  CardContent,
} from "@/components/molecules/card/Card";
import CardVotesCounter from "@/components/molecules/card/CardVotesCounter";
import { Column } from "@/components/molecules/column/Column";
import { CardGroup } from "@/components/molecules/dragndrop/CardGroup";
import { useRetro } from "@/context/retro/RetroContext.hook";
import { useUser } from "@/context/user/UserContext.hook";
import { cn } from "@/lib/utils";

export const VoteView = () => {
  const { columns, cards, teamUsers, votes, maxVotes, addVote, removeVote } =
    useRetro();
  const { user } = useUser();

  const votesLeft =
    maxVotes - votes.filter((vote) => user?.id === vote.voterId).length;

  return (
    <div className={"flex h-full flex-col"}>
      <div
        className={
          "m-0 mx-2 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border-2 border-dashed border-accent bg-note px-3 py-2 text-sm"
        }
        data-testid="vote-pool"
      >
        <span>Twoja pula głosów:</span>
        <span aria-hidden className={"flex gap-1"}>
          {Array.from({ length: maxVotes }, (_, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: decorative dots
              key={i}
              className={cn(
                "size-4 rounded-full border-2",
                i < votesLeft
                  ? "border-accent bg-accent"
                  : "border-border border-dashed",
              )}
            />
          ))}
        </span>
        <span className={"font-mono font-semibold"}>
          {votesLeft}/{maxVotes}
        </span>
        <span className={"text-muted-foreground"}>
          Na jeden temat możesz oddać kilka głosów.
        </span>
      </div>
      <div
        className={
          "grid min-h-0 flex-1 grid-flow-col [grid-auto-columns:minmax(300px,1fr)]"
        }
      >
        {columns?.map((column) => {
          const columnCards = cards.filter((c) => c.columnId === column.id);

          return (
            <Column
              className={"pb-22"}
              key={column.id}
              columnData={{
                name: column.name,
                description: column.description,
              }}
            >
              <div className="flex flex-col gap-2">
                {columnCards
                  .filter((c) => c.parentCardId === null)
                  .map((group) => {
                    const groupCards = [
                      group,
                      ...cards.filter((c) => c.parentCardId === group.id),
                    ];
                    return (
                      <CardGroup
                        key={group.id}
                        columnId={column.id}
                        parentCardId={group.id}
                      >
                        {groupCards.map((card, index) => {
                          const author = teamUsers.find(
                            (user) => user.id === card.authorId,
                          );
                          const userVotes = votes.filter(
                            (vote) =>
                              user?.id === vote.voterId &&
                              (vote.parentCardId === card.id ||
                                vote.parentCardId === card.parentCardId),
                          ).length;

                          return (
                            <Card
                              id={card.id}
                              key={card.id}
                              style={{ marginTop: index === 0 ? 0 : -80 }}
                            >
                              <CardContent text={card.text} />
                              <CardAuthor
                                author={{
                                  avatar: author?.avatar_link || "",
                                  name: author?.nick || "",
                                  id: card.authorId,
                                }}
                              />
                              {groupCards.length === index + 1 && (
                                <CardActions>
                                  <CardVotesCounter
                                    className={"h-full"}
                                    canIncrement={votesLeft > 0}
                                    count={userVotes}
                                    onIncrement={() => {
                                      addVote(card.id);
                                    }}
                                    onDecrement={() => {
                                      removeVote(card.id);
                                    }}
                                  />
                                </CardActions>
                              )}
                            </Card>
                          );
                        })}
                      </CardGroup>
                    );
                  })}
              </div>
            </Column>
          );
        })}
      </div>
    </div>
  );
};
