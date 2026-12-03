import type { RoomState } from "shared/model/retro/retro.events";

type StageInfo = {
  state: RoomState;
  name: string;
  you: string;
  facilitator: string;
  tip: string;
};

/** Stage names and the help shown under the "?" of the stage dial. */
export const RETRO_STAGES: StageInfo[] = [
  {
    state: "warmup",
    name: "Rozgrzewka",
    you: "Kręcimy kołem i gramy w wylosowaną grę na rozluźnienie.",
    facilitator:
      "Uruchamia losowanie, wkleja link do pokoju gry i przechodzi do retro.",
    tip: "Rozgrzewkę można pominąć przy tworzeniu retrospektywy.",
  },
  {
    state: "reflection",
    name: "Refleksja",
    you: "Zapisz swoje obserwacje w kolumnach. Reszta zespołu widzi tylko ich liczbę.",
    facilitator:
      "Pilnuje czasu i przechodzi dalej, gdy pasek gotowości jest pełny.",
    tip: "Enter zapisuje kartę. Pomysły ze sprintu czekają we Wrzutkach.",
  },
  {
    state: "group",
    name: "Grupowanie",
    you: "Połącz karty o tym samym temacie: przeciągnij jedną na drugą.",
    facilitator: "Może przestawiać karty całego zespołu i kolejność kolumn.",
    tip: "Upuść kartę obok grupy, żeby ją z niej wyjąć.",
  },
  {
    state: "vote",
    name: "Głosowanie",
    you: "Rozdaj swoje głosy na tematy, o których chcesz porozmawiać.",
    facilitator: "Ustala limit głosów przyciskiem z kciukiem w toolbarze.",
    tip: "Na jeden temat możesz oddać kilka głosów.",
  },
  {
    state: "discuss",
    name: "Dyskusja",
    you: "Rozmawiamy o tematach od najwyżej ocenionych i zapisujemy action pointy.",
    facilitator: "Przełącza tematy strzałkami i kończy retro flagą.",
    tip: "Kliknij avatar na action poincie, żeby wybrać właściciela.",
  },
];

const stageName = (state: RoomState) =>
  RETRO_STAGES.find((stage) => stage.state === state)?.name;

const NEXT_STAGE: Partial<Record<RoomState, string>> = {
  reflection: "group",
  group: "vote",
  vote: "discuss",
};
const PREV_STAGE: Partial<Record<RoomState, string>> = {
  reflection: "warmup",
  group: "reflection",
  vote: "group",
  discuss: "vote",
};

/** Tooltips of the toolbar arrows, e.g. "Dalej: Grupowanie". */
export function navigationLabels(roomState: RoomState) {
  const next = NEXT_STAGE[roomState];
  const prev = PREV_STAGE[roomState];
  return {
    next:
      roomState === "discuss"
        ? "Następny temat"
        : `Dalej: ${stageName(next as RoomState) ?? "następny etap"}`,
    prev:
      roomState === "discuss"
        ? "Poprzedni temat"
        : `Wróć: ${stageName(prev as RoomState) ?? "poprzedni etap"}`,
  };
}
