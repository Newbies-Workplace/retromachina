import { AxiosError } from "axios";
import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { TeamResponse } from "shared/model/team/team.response";
import { toast } from "sonner";
import { RetroService } from "@/api/Retro.service";
import { TeamService } from "@/api/Team.service";
import { AnimatedBackground } from "@/components/organisms/animated_background/AnimatedBackground";
import Navbar from "@/components/organisms/navbar/Navbar";
import { Button } from "@/components/ui/button";

export const InviteView: React.FC = () => {
  const { inviteKey } = useParams<{ inviteKey: string }>();
  const navigate = useNavigate();
  const [team, setTeam] = useState<TeamResponse>();

  useEffect(() => {
    if (!inviteKey) {
      return;
    }

    TeamService.getTeamByInviteKey(inviteKey)
      .then((team) => {
        setTeam(team);
      })
      .catch((e) => {
        if ((e as AxiosError)?.response?.status === 400) {
          toast.error("Jesteś już członkiem tego zespołu");
        } else {
          navigate("/404");
        }
      });
  }, [inviteKey, navigate]);

  if (!inviteKey) {
    return <Navigate to={"/"} />;
  }

  const onJoinTeamPress = () => {
    if (!inviteKey || !team) return;

    TeamService.acceptTeamInvite(inviteKey)
      .then(() => {
        RetroService.getRetrosByTeamId(team.id)
          .then((teamRetros) => {
            const activeRetro = teamRetros.find((retro) => retro.is_running);

            if (activeRetro) {
              navigate(`/retro/${activeRetro.id}`);
            } else {
              navigate(`/team/${team.id}/board`);
            }
          })
          .catch(() => {
            navigate("/");
          });
      })
      .catch(() => {
        toast.error("Nie udało się dołączyć do zespołu");
      });
  };

  return (
    <>
      <Navbar />

      <AnimatedBackground>
        <section
          className={
            "m-4 flex w-full max-w-md flex-col overflow-hidden rounded-2xl border-2 border-walnut-deep bg-card shadow-md"
          }
          aria-labelledby={"invite-title"}
        >
          <div
            className={
              "bg-linear-to-b from-walnut to-walnut-deep px-5 py-4 text-secondary-foreground"
            }
          >
            <h1 id={"invite-title"} className={"m-0 text-lg font-semibold"}>
              Zaproszenie do zespołu
            </h1>
          </div>

          <div className={"flex flex-col items-center gap-4 p-6 text-center"}>
            {team === undefined && (
              <span className={"text-muted-foreground"}>Ładowanie…</span>
            )}
            {team && (
              <>
                <p className={"m-0"}>Dołączasz do zespołu</p>
                <p className={"m-0 text-3xl font-semibold"}>{team.name}</p>
                <p className={"m-0 text-sm text-muted-foreground"}>
                  Po dołączeniu zobaczysz tablicę zadań zespołu, a jeśli trwa
                  retro, od razu do niego trafisz.
                </p>

                <Button
                  size={"lg"}
                  className={"h-11 w-full text-base"}
                  onClick={onJoinTeamPress}
                  data-testid={"join-team-button"}
                >
                  Dołącz do zespołu
                </Button>
              </>
            )}
          </div>
        </section>
      </AnimatedBackground>
    </>
  );
};
