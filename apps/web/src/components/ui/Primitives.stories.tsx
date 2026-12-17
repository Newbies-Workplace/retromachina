import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Badge } from "./badge";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Input } from "./input";
import { Label } from "./label";
import { Progress } from "./progress";
import { Slider } from "./slider";
import { Spinner } from "./spinner";
import { Switch } from "./switch";
import { Textarea } from "./textarea";

/**
 * Every base control on one page, so a token change can be checked in the
 * day and night theme at once (theme switch in the toolbar).
 */
const meta = {
  title: "ui/Primitives",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const BUTTON_VARIANTS = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

export const Buttons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {BUTTON_VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          <span className="w-24 font-mono text-xs text-muted-foreground">
            {variant}
          </span>
          <Button variant={variant}>Zapisz</Button>
          <Button variant={variant} size="lg">
            <PlusIcon /> Dodaj
          </Button>
          <Button variant={variant} size="icon" aria-label="Usuń">
            <Trash2Icon />
          </Button>
          <Button variant={variant} disabled>
            Wyłączony
          </Button>
        </div>
      ))}
    </div>
  ),
};

export const Badges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Nowe</Badge>
      <Badge variant="secondary">Zespół</Badge>
      <Badge variant="destructive">Koniec czasu</Badge>
      <Badge variant="outline">3 głosy</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
};

export const Form: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="story-name">Nazwa zespołu</Label>
        <Input id="story-name" placeholder="np. Frontend" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="story-card">Treść karty</Label>
        <Textarea id="story-card" placeholder="Co poszło dobrze?" />
      </div>
      <Label className="flex items-center gap-2">
        <Checkbox defaultChecked /> Anonimowe karty
      </Label>
      <Label className="flex items-center gap-2">
        <Switch defaultChecked /> Tylko moje zadania
      </Label>
      <Slider defaultValue={[60]} max={100} aria-label="Głośność" />
      <Progress value={66} aria-label="Gotowość" />
      <Spinner />
    </div>
  ),
};
