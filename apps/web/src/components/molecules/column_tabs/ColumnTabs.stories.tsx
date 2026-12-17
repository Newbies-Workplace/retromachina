import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColumnTabs } from "./ColumnTabs";

const COLUMNS = [
  { id: "good", name: "Co poszło dobrze" },
  { id: "bad", name: "Co poszło źle" },
  { id: "ideas", name: "Pomysły" },
];

const meta = {
  title: "molecules/ColumnTabs",
  component: ColumnTabs,
  args: {
    columns: COLUMNS,
    children: COLUMNS.map((column) => (
      <div
        key={column.id}
        className="h-64 rounded-lg border bg-card p-4 text-card-foreground"
      >
        {column.name}
      </div>
    )),
  },
  parameters: { viewport: { defaultViewport: "mobile1" } },
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ColumnTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Phone: Story = {};
