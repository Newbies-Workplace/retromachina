import { CombineIcon } from "lucide-react";
import type React from "react";
import {
  Card,
  CardAuthor,
  CardContent,
} from "@/components/molecules/card/Card";
import { Column } from "@/components/molecules/column/Column";
import { ColumnTabs } from "@/components/molecules/column_tabs/ColumnTabs";
import { CardGroup } from "@/components/molecules/dragndrop/CardGroup";
import { ColumnCards } from "@/components/molecules/dragndrop/ColumnCards";
import { DraggableCard } from "@/components/molecules/dragndrop/DraggableCard";
import { SLOT_MACHINE_ANIMATION_DURATION } from "@/components/organisms/slot_machine/SlotMachine";
import { useRetro } from "@/context/retro/RetroContext.hook";
import { useDebounce } from "@/hooks/useDebounce";
import { pluralText } from "@/lib/pluralText";
import { cn } from "@/lib/utils";

export const GroupView: React.FC = () => {
  const {
    teamUsers,
    columns,
    cards,
    moveCard,
    slotMachineVisible,
    highlightedUserId,
  } = useRetro();
  const delayedHighlightedUserId = useDebounce(
    highlightedUserId,
    SLOT_MACHINE_ANIMATION_DURATION,
  );

  return (
    <div className={"flex h-full flex-col"}>
      <p
        className={
          "m-0 mx-2 mt-2 flex items-center gap-2 rounded-lg border-2 border-dashed border-accent bg-note px-3 py-2 text-sm"
        }
        data-testid="group-hint"
      >
        <CombineIcon aria-hidden className={"size-4 shrink-0 text-secondary"} />
        Przeciągnij kartę na inną, żeby połączyć je w jeden temat. Upuść ją obok
        grupy, żeby ją wyjąć. Z wciśniętym Shift grupa się rozsuwa.
      </p>
      <ColumnTabs
        columns={columns}
        className={cn(slotMachineVisible && "pb-28")}
      >
        {columns.map((column) => {
          const columnCards = cards.filter((c) => c.columnId === column.id);

          return (
            <Column
              key={column.id}
              columnData={{
                name: column.name,
                description: column.description,
              }}
            >
              <ColumnCards columnId={column.id} onCardDropped={moveCard}>
                {columnCards
                  .filter((c) => c.parentCardId === null)
                  .sort((a, b) => {
                    if (!slotMachineVisible || a.authorId === b.authorId) {
                      return 0;
                    }

                    if (a.authorId === delayedHighlightedUserId) {
                      return -1;
                    }

                    if (b.authorId === delayedHighlightedUserId) {
                      return 1;
                    }

                    return 0;
                  })
                  .map((group) => {
                    const groupCards = [
                      group,
                      ...cards.filter((c) => c.parentCardId === group.id),
                    ];

                    const isGroupHidden =
                      slotMachineVisible &&
                      delayedHighlightedUserId !== null &&
                      delayedHighlightedUserId !== group.authorId &&
                      !groupCards
                        .map((card) => card.authorId)
                        .includes(delayedHighlightedUserId);

                    return (
                      <div key={group.id} className={"flex flex-col gap-1"}>
                        {groupCards.length > 1 && (
                          <span
                            className={
                              "self-start rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground"
                            }
                            data-testid="group-label"
                          >
                            Temat · {groupCards.length}{" "}
                            {pluralText(groupCards.length, {
                              one: "karta",
                              few: "karty",
                              other: "kart",
                            })}
                          </span>
                        )}
                        <CardGroup
                          parentCardId={group.id}
                          columnId={column.id}
                          className={cn(
                            "transition-opacity",
                            isGroupHidden && "opacity-30",
                          )}
                          onCardDropped={moveCard}
                        >
                          {groupCards.map((card, index) => {
                            const user = teamUsers.find(
                              (user) => user.id === card.authorId,
                            );

                            return (
                              <DraggableCard
                                key={card.id}
                                parentCardId={card.parentCardId}
                                cardId={card.id}
                                columnId={column.id}
                                className={cn(index === 0 ? "mt-0" : "-mt-20")}
                              >
                                <Card id={card.id}>
                                  <CardContent text={card.text} />
                                  <CardAuthor
                                    author={{
                                      avatar: user?.avatar_link || "",
                                      name: user?.nick || "",
                                      id: card.authorId,
                                    }}
                                  />
                                </Card>
                              </DraggableCard>
                            );
                          })}
                        </CardGroup>
                      </div>
                    );
                  })}
              </ColumnCards>
            </Column>
          );
        })}
      </ColumnTabs>
    </div>
  );
};
