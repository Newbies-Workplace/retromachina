import dayjs from "dayjs";
import { PlusIcon, TrashIcon } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import type { TaskResponse } from "shared/model/task/task.response";
import {
  Card,
  CardActions,
  CardAuthor,
  CardContent,
  CardMetadataTooltip,
} from "@/components/molecules/card/Card";
import { Column } from "@/components/molecules/column/Column";
import { ColumnCards } from "@/components/molecules/dragndrop/ColumnCards";
import { DraggableCard } from "@/components/molecules/dragndrop/DraggableCard";
import { EmptyState } from "@/components/molecules/empty_state/EmptyState";
import { UserAvatar } from "@/components/molecules/user_avatar/UserAvatar";
import Navbar from "@/components/organisms/navbar/Navbar";
import { AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useBoard } from "@/context/board/BoardContext.hook";
import { useUser } from "@/context/user/UserContext.hook";
import { useTeamRole } from "@/hooks/useTeamRole";
import { uuidv4 } from "@/lib/uuid";

export const TeamBoardView: React.FC = () => {
  const {
    board,
    teamId,
    teamUsers,
    activeUsers,
    moveTask,
    createTask,
    updateTask,
    deleteTask,
    filters,
    setFilters,
  } = useBoard();
  const [creatingTask, setCreatingTask] = useState<TaskResponse>();
  const { user } = useUser();
  const { isOwner } = useTeamRole(teamId);
  const navigate = useNavigate();

  if (!board || !user) {
    return (
      <div>
        <Navbar />
        Ładowanie…
      </div>
    );
  }

  const onEditClick = () => {
    navigate("edit");
  };

  const onCreateCardClick = (columnId: string) => {
    setCreatingTask({
      id: uuidv4(),
      text: "",
      columnId: columnId,
      ownerId: user?.id,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    });
  };

  const onSaveCreatedTask = (text: string, columnId: string) => {
    if (!creatingTask) {
      return;
    }
    const trimmedText = text.trim();

    if (trimmedText.length === 0) {
      setCreatingTask(undefined);
      return;
    }

    createTask(
      creatingTask.id,
      trimmedText,
      creatingTask.ownerId ?? null,
      columnId,
    );
    setCreatingTask(undefined);
  };

  return (
    <>
      <Navbar
        topContent={
          <>
            <div className={"flex flex-row items-center gap-4"}>
              <label
                htmlFor="only-mine-switch"
                className={
                  "flex h-9 cursor-pointer flex-row items-center gap-2 rounded-full border border-border bg-card px-3 text-card-foreground"
                }
              >
                <span className={"text-sm"}>Tylko moje zadania</span>

                <Switch
                  id="only-mine-switch"
                  data-testid="only-mine-switch"
                  checked={filters.showOnlyMyTasks}
                  onCheckedChange={() => {
                    setFilters({
                      ...filters,
                      showOnlyMyTasks: !filters.showOnlyMyTasks,
                    });
                  }}
                />
              </label>

              {isOwner && (
                <Button
                  size={"sm"}
                  onClick={onEditClick}
                  data-testid="edit-board"
                >
                  Edytuj
                </Button>
              )}
            </div>

            <AvatarGroup className="pt-2">
              {teamUsers
                .filter((teamUser) => teamUser.id !== user.id)
                .map((teamUser) => {
                  const activeUser = activeUsers.find(
                    (user) => user.userId === teamUser.id,
                  );

                  if (!activeUser) return null;

                  return (
                    <Tooltip key={activeUser.userId}>
                      <TooltipTrigger
                        render={
                          <UserAvatar
                            avatarUrl={activeUser.avatar_link}
                            name={teamUser.nick}
                          />
                        }
                      />
                      <TooltipContent>{teamUser.nick}</TooltipContent>
                    </Tooltip>
                  );
                })}
            </AvatarGroup>
          </>
        }
      />

      <div
        className={
          "grid grid-flow-col [grid-auto-columns:minmax(300px,1fr)] h-full scrollbar"
        }
      >
        {[...(board.columns ?? [])]
          .sort((a, b) => a.order - b.order)
          .map((column, columnIndex) => (
            <Column
              key={column.id}
              columnData={{
                name: column.name,
                description: null,
              }}
              headerRight={
                <Button
                  size={"icon"}
                  aria-label={"Dodaj zadanie"}
                  data-testid="board-add-task"
                  onClick={() => onCreateCardClick(column.id)}
                >
                  <PlusIcon className={"size-4"} />
                </Button>
              }
            >
              <ColumnCards
                columnId={column.id}
                onCardDropped={(action) => moveTask(action.cardId, column.id)}
              >
                {columnIndex === 0 &&
                  board.tasks.length === 0 &&
                  !creatingTask && (
                    <EmptyState
                      data-testid="board-empty"
                      className={"max-w-none p-4 shadow-none"}
                      illustration={"cassette"}
                      title={"Czysta kaseta"}
                      description={
                        "Na tablicy nie ma zadań. Action pointy z retro trafią tu same, możesz też dodać zadanie ręcznie."
                      }
                      action={
                        <Button onClick={() => onCreateCardClick(column.id)}>
                          <PlusIcon />
                          Dodaj zadanie
                        </Button>
                      }
                    />
                  )}

                {creatingTask &&
                  creatingTask?.columnId === column.id &&
                  (() => {
                    const author = teamUsers.find(
                      (user) => user.id === creatingTask.ownerId,
                    );

                    return (
                      <Card id={creatingTask.id}>
                        <CardContent
                          text={creatingTask.text}
                          editable
                          autoFocus
                          onSave={(text) => onSaveCreatedTask(text, column.id)}
                        />
                        <CardAuthor
                          author={
                            author && creatingTask.ownerId
                              ? {
                                  avatar: author.avatar_link,
                                  name: author.nick,
                                  id: creatingTask.ownerId,
                                }
                              : undefined
                          }
                        />
                      </Card>
                    );
                  })()}

                {board.tasks
                  .filter((task) => task.columnId === column.id)
                  .sort((a, b) => {
                    if (!filters.showOnlyMyTasks || a.ownerId === b.ownerId) {
                      return 0;
                    }

                    if (a.ownerId === user.id) {
                      return -1;
                    }

                    if (b.ownerId === user.id) {
                      return 1;
                    }

                    return 0;
                  })
                  .map((task) => {
                    const author = teamUsers.find(
                      (user) => user.id === task.ownerId,
                    );

                    return (
                      <DraggableCard
                        key={task.id}
                        parentCardId={null}
                        cardId={task.id}
                        columnId={column.id}
                        className={
                          filters.showOnlyMyTasks && task.ownerId !== user.id
                            ? "opacity-30"
                            : ""
                        }
                      >
                        <Card id={task.id}>
                          <CardContent
                            text={task.text}
                            editable
                            onSave={(text: string) =>
                              updateTask(task.id, author?.id ?? null, text)
                            }
                          />
                          <CardAuthor
                            author={
                              author && task.ownerId
                                ? {
                                    avatar: author.avatar_link,
                                    name: author.nick,
                                    id: task.ownerId,
                                  }
                                : undefined
                            }
                            teamUsers={teamUsers.map((user) => ({
                              id: user.id,
                              name: user.nick,
                              avatar: user.avatar_link,
                            }))}
                            editable
                            onUserChange={(ownerId: string | null) =>
                              updateTask(task.id, ownerId, task.text)
                            }
                          />
                          <CardActions>
                            <Button
                              size={"icon"}
                              variant={"destructive"}
                              className={
                                "transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:opacity-100 [@media(hover:hover)]:group-focus-within/card:opacity-100"
                              }
                              aria-label={"Usuń zadanie"}
                              data-testid="card-delete"
                              onClick={() => deleteTask(task.id)}
                            >
                              <TrashIcon className={"size-4"} />
                            </Button>

                            <CardMetadataTooltip
                              createdAt={task.createdAt}
                              updatedAt={task.updatedAt}
                            />
                          </CardActions>
                        </Card>
                      </DraggableCard>
                    );
                  })}
              </ColumnCards>
            </Column>
          ))}
      </div>
    </>
  );
};
