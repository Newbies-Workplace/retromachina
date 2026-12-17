import type React from "react";
import { useNavigate } from "react-router";
import { EmptyState } from "@/components/molecules/empty_state/EmptyState";
import Navbar from "@/components/organisms/navbar/Navbar";
import { Button } from "@/components/ui/button";

export const NotFoundView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className={"flex h-full flex-col items-center justify-center p-4"}>
        <EmptyState
          illustration={"turntable"}
          title={"Zgubiony rowek"}
          description={
            <>
              <span
                className={
                  "block font-mono text-lg font-semibold text-foreground"
                }
              >
                404
              </span>
              Tej strony nie ma albo zmieniła adres. Wróćmy do początku płyty.
            </>
          }
          action={
            <Button onClick={() => navigate("/")}>
              Powrót na stronę główną
            </Button>
          }
        />
      </main>
    </>
  );
};
