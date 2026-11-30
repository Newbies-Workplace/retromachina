import type React from "react";
import { AnimatedBackground } from "@/components/organisms/animated_background/AnimatedBackground";
import { GramophonePlayer } from "@/components/organisms/gramophone/GramophonePlayer";
import { useVinylStopOnDrop } from "@/components/organisms/gramophone/useVinylStopOnDrop";
import { VinylPicker } from "@/components/organisms/gramophone/VinylPicker";
import Navbar from "@/components/organisms/navbar/Navbar";
import { useGramophone } from "@/context/gramophone/GramophoneContext.hook";

export const GramophoneView: React.FC = () => {
  const { currentVinyl, playVinyl } = useGramophone();

  useVinylStopOnDrop();

  return (
    <>
      <Navbar />

      <AnimatedBackground contentClassName="inset-0 flex">
        <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-4 py-8">
          <section className="flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border-2 border-walnut-deep bg-card text-card-foreground shadow-lg">
            <header className="bg-linear-to-b from-walnut to-walnut-deep px-5 py-4 text-secondary-foreground">
              <h1 className="font-harlow-solid-italic text-4xl">Gramofon</h1>
              <p className="mt-1 text-sm text-secondary-foreground/85">
                Muzyka w tle do pisania kartek. Przeciągnij płytę na talerz,
                żeby ją puścić, albo zdejmij ją z talerza, żeby zatrzymać.
              </p>
            </header>

            <div className="flex flex-col items-center gap-6 p-5">
              <div className="flex w-full justify-center py-2 sm:py-14">
                <GramophonePlayer
                  className="shadow-2xl sm:scale-150"
                  activeVinyl={currentVinyl}
                  onVinylDropped={(vinyl) => playVinyl(vinyl)}
                />
              </div>

              <div className="flex w-full flex-col items-center gap-2">
                <h2 className="text-sm font-semibold">Skrzynka z płytami</h2>
                <VinylPicker activeVinyl={currentVinyl} />
              </div>

              <p
                className="text-center text-sm text-muted-foreground"
                data-testid="gramophone-now-playing"
              >
                {currentVinyl
                  ? `Teraz gra: ${currentVinyl.name}${currentVinyl.author ? ` (${currentVinyl.author})` : ""}`
                  : "Nic nie gra. Wybierz płytę ze skrzynki."}
              </p>
            </div>
          </section>
        </div>
      </AnimatedBackground>
    </>
  );
};
