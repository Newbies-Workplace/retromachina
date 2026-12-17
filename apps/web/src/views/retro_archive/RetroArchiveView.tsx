import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import type { RetroResponse } from "shared/model/retro/retro.response";
import { RetroService } from "@/api/Retro.service";
import { EmptyState } from "@/components/molecules/empty_state/EmptyState";
import {
  PageCard,
  PageCardContent,
  PageCardHeader,
} from "@/components/molecules/page_card/PageCard";
import Navbar from "@/components/organisms/navbar/Navbar";
import { ResponsivePageLayout } from "@/components/organisms/responsive_page_layout/ResponsivePageLayout";
import { useTeam } from "@/hooks/useTeamRole";
import { pluralText } from "@/lib/pluralText";

export const RetroArchiveView = () => {
  const navigate = useNavigate();
  const { teamId } = useParams<{ teamId: string }>();
  const team = useTeam(teamId ?? "");
  const [retros, setRetros] = useState<RetroResponse[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!teamId) return;

    RetroService.getRetrosByTeamId(teamId)
      .then((retros) => {
        setRetros(retros);
      })
      .catch(console.log)
      .finally(() => setIsLoaded(true));
  }, [teamId]);

  if (!teamId || !team) {
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <Navbar />
      <ResponsivePageLayout>
        <PageCard className="max-w-6xl">
          <PageCardHeader className={"text-2xl"} data-testid="archive-header">
            Archiwum{team ? ` · ${team.name}` : ""}
          </PageCardHeader>

          {isLoaded && retros.length === 0 && (
            <PageCardContent className={"flex justify-center"}>
              <EmptyState
                data-testid="archive-empty"
                className={"shadow-none"}
                illustration={"crate"}
                title={"Pusta skrzynka"}
                description={
                  "Po zakończeniu retro znajdziesz tu jego podsumowanie: karty, głosy i action pointy."
                }
              />
            </PageCardContent>
          )}

          {retros.length > 0 && (
            <PageCardContent
              className={
                "grid h-full grid-cols-1 gap-3 scrollbar sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              }
            >
              {retros.map((retro) => {
                const date = dayjs(retro.date);

                if (retro.is_running) {
                  return (
                    <button
                      type={"button"}
                      data-testid="current-retro"
                      key={retro.id}
                      className={
                        "flex cursor-pointer flex-col items-start gap-1 rounded-xl border-2 border-destructive bg-note p-4 text-left shadow-sm transition hover:translate-y-0.5 hover:shadow-none focus-visible:outline-2 focus-visible:outline-ring"
                      }
                      onClick={() => navigate(`/retro/${retro.id}/reflection`)}
                    >
                      <span
                        className={
                          "flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-destructive-text"
                        }
                      >
                        <span
                          aria-hidden
                          className={
                            "size-2 animate-pulse rounded-full bg-destructive"
                          }
                        />
                        Na antenie
                      </span>{" "}
                      <span className={"text-lg font-semibold"}>
                        Retro w trakcie
                      </span>{" "}
                      <span className={"text-sm text-muted-foreground"}>
                        Dołącz do zespołu
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    type={"button"}
                    data-testid="retro"
                    key={retro.id}
                    className={
                      "flex cursor-pointer flex-col items-start gap-1 rounded-xl border-2 border-border bg-note p-4 text-left shadow-sm transition hover:translate-y-0.5 hover:border-accent hover:shadow-none focus-visible:outline-2 focus-visible:outline-ring"
                    }
                    onClick={() => navigate(`/retro/${retro.id}/summary`)}
                  >
                    <span
                      className={
                        "text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      }
                    >
                      Retro
                    </span>{" "}
                    <span className={"font-mono text-lg font-semibold"}>
                      {date.format("DD.MM.YYYY")}
                    </span>{" "}
                    <span className={"text-sm text-muted-foreground"}>
                      {date.format("HH:mm")}
                    </span>{" "}
                    {retro.stats && (
                      <span
                        className={
                          "mt-1 w-full border-t-2 border-dashed border-border pt-1 font-mono text-xs text-muted-foreground"
                        }
                        data-testid="retro-stats"
                      >
                        {retro.stats.cards}{" "}
                        {pluralText(retro.stats.cards, {
                          one: "karta",
                          few: "karty",
                          other: "kart",
                        })}{" "}
                        · {retro.stats.topics}{" "}
                        {pluralText(retro.stats.topics, {
                          one: "temat",
                          few: "tematy",
                          other: "tematów",
                        })}{" "}
                        · {retro.stats.votes}{" "}
                        {pluralText(retro.stats.votes, {
                          one: "głos",
                          few: "głosy",
                          other: "głosów",
                        })}
                      </span>
                    )}
                  </button>
                );
              })}
            </PageCardContent>
          )}
        </PageCard>
      </ResponsivePageLayout>
    </>
  );
};
