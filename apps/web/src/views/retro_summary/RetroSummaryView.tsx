import dayjs from "dayjs";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { RetroResponse } from "shared/model/retro/retro.response";
import type { TaskResponse } from "shared/model/task/task.response";
import type { UserResponse } from "shared/model/user/user.response";
import { RetroService } from "@/api/Retro.service";
import { TaskService } from "@/api/Task.service";
import { UserService } from "@/api/User.service";
import { Card, CardContent } from "@/components/molecules/card/Card";
import {
  PageCard,
  PageCardContent,
  PageCardHeader,
} from "@/components/molecules/page_card/PageCard";
import { UserAvatar } from "@/components/molecules/user_avatar/UserAvatar";
import Navbar from "@/components/organisms/navbar/Navbar";
import { ResponsivePageLayout } from "@/components/organisms/responsive_page_layout/ResponsivePageLayout";
import { Button } from "@/components/ui/button";
import { useTeam } from "@/hooks/useTeamRole";

export const RetroSummaryView = () => {
  const { retroId } = useParams<{ retroId: string }>();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<TaskResponse[]>([]);
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [retro, setRetro] = useState<RetroResponse | null>(null);
  const team = useTeam(retro?.team_id ?? "");

  const userWithTasks = useMemo(
    () =>
      users.filter(
        (user) => tasks.filter((task) => task.ownerId === user.id).length !== 0,
      ),
    [users, tasks],
  );
  const userWithoutTasks = useMemo(
    () =>
      users.filter(
        (user) => tasks.filter((task) => task.ownerId === user.id).length === 0,
      ),
    [users, tasks],
  );
  const unassignedTasks = useMemo(
    () => tasks.filter((task) => !task.ownerId),
    [tasks],
  );

  useEffect(() => {
    if (!retroId) return;

    TaskService.getTasksByRetroId(retroId).then((tasks) => {
      setTasks(tasks);
    });

    RetroService.getRetroByRetroId(retroId).then((retro) => {
      setRetro(retro);

      UserService.getUsersByTeamId(retro.team_id).then((users) => {
        setUsers(users);
      });
    });
  }, []);

  return (
    <>
      <Navbar />

      <ResponsivePageLayout>
        <PageCard className="max-w-6xl">
          <PageCardHeader className={"flex flex-wrap items-baseline gap-x-3"}>
            <span data-testid="summary-header">
              Retro {dayjs(retro?.date).format("DD.MM.YYYY")}
            </span>
            {team && (
              <span className={"text-base font-normal opacity-85"}>
                {team.name}
              </span>
            )}
          </PageCardHeader>

          <PageCardContent className={"grow justify-between"}>
            <section
              data-testid="summary-stats"
              aria-label={"Podsumowanie w liczbach"}
              className={
                "mx-auto mb-6 w-full max-w-md rounded-sm border-y-4 border-dotted border-walnut bg-note px-5 py-4 font-mono text-sm shadow-md"
              }
            >
              <p
                className={"m-0 text-center text-xs uppercase tracking-widest"}
              >
                Paragon z retro
              </p>
              <p
                className={"m-0 mb-3 text-center text-xs text-muted-foreground"}
              >
                {dayjs(retro?.date).format("DD.MM.YYYY HH:mm")}
              </p>
              <dl className={"m-0 border-y-2 border-dashed border-border py-2"}>
                <ReceiptRow label={"Karty"} value={retro?.stats?.cards} />
                <ReceiptRow label={"Tematy"} value={retro?.stats?.topics} />
                <ReceiptRow label={"Głosy"} value={retro?.stats?.votes} />
                <ReceiptRow label={"Piszący"} value={retro?.stats?.authors} />
              </dl>
              <dl className={"m-0 pt-2"}>
                <ReceiptRow
                  label={"Action pointy"}
                  value={tasks.length}
                  strong
                />
                <ReceiptRow
                  label={"Osoby z zadaniami"}
                  value={`${userWithTasks.length}/${users.length}`}
                />
                <ReceiptRow
                  label={"Bez właściciela"}
                  value={unassignedTasks.length}
                />
              </dl>
            </section>

            {userWithTasks.map((user) => {
              const userTasks = tasks.filter(
                (task) => task.ownerId === user.id,
              );

              return (
                <div key={user.id} className={"flex flex-col gap-4 w-full"}>
                  <div
                    className={
                      "flex flex-row justify-center items-center gap-4"
                    }
                  >
                    <UserAvatar avatarUrl={user.avatar_link} name={user.nick} />

                    {user.nick}
                  </div>

                  <div
                    className={
                      "flex items-center justify-center gap-4 flex-wrap w-full"
                    }
                  >
                    {userTasks.map((task) => {
                      return (
                        <Card
                          id={task.id}
                          key={task.id}
                          className={"w-[350px]"}
                        >
                          <CardContent text={task.text} />
                        </Card>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {unassignedTasks.length !== 0 && (
              <div className={"flex flex-col gap-4 w-full pt-4"}>
                <div
                  className={
                    "flex flex-row justify-center flex-wrap gap-4 font-semibold"
                  }
                >
                  Nieprzypisane zadania
                </div>

                <div
                  className={
                    "flex items-center justify-center gap-4 flex-wrap w-full"
                  }
                >
                  {unassignedTasks.map((task) => {
                    return (
                      <Card id={task.id} key={task.id} className={"w-[350px]"}>
                        <CardContent text={task.text} />
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {userWithoutTasks.length !== 0 && (
              <div className={"flex flex-col gap-4 w-full pt-4"}>
                <div className={"flex flex-row justify-center flex-wrap gap-4"}>
                  {userWithoutTasks.map((user) => {
                    return (
                      <div
                        className={
                          "flex flex-row justify-center items-center gap-4"
                        }
                        key={user.id}
                      >
                        <UserAvatar
                          avatarUrl={user.avatar_link}
                          name={user.nick}
                        />

                        {user.nick}
                      </div>
                    );
                  })}
                </div>

                <div className={"self-center"}>Brak zadań</div>
              </div>
            )}

            <Button
              className={"mt-4 self-end"}
              onClick={() => {
                navigate(`/team/${retro?.team_id}/board`);
              }}
            >
              Powrót do listy zadań
            </Button>
          </PageCardContent>
        </PageCard>
      </ResponsivePageLayout>
    </>
  );
};

const ReceiptRow = ({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: number | string | undefined;
  strong?: boolean;
}) => (
  <div
    className={
      strong
        ? "flex justify-between py-0.5 text-base font-semibold"
        : "flex justify-between py-0.5"
    }
  >
    <dt>{label}</dt>
    <dd className={"m-0"}>{value ?? "–"}</dd>
  </div>
);
