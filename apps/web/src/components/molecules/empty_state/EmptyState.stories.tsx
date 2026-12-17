import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/components/ui/button";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "molecules/EmptyState",
  component: EmptyState,
  args: {
    illustration: "radio",
    title: "Cisza w eterze",
    description: "Nie masz jeszcze zespołu. Utwórz go albo poproś o link.",
    action: <Button>Utwórz zespół</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radio: Story = {};
export const Turntable: Story = {
  args: {
    illustration: "turntable",
    title: "Zgubiony rowek",
    description: "Tej strony nie ma. Wróć na stronę główną.",
  },
};
export const Cassette: Story = {
  args: {
    illustration: "cassette",
    title: "Pusta kaseta",
    description: "Tablica jest pusta. Action pointy z retro trafią tutaj.",
    action: undefined,
  },
};
export const Crate: Story = {
  args: {
    illustration: "crate",
    title: "Pusta skrzynka",
    description: "Po pierwszym retro znajdziesz tu jego podsumowanie.",
    action: undefined,
  },
};
