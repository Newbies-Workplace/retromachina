import type { Meta, StoryObj } from "@storybook/react-vite";
import { StageHelp } from "./StageHelp";

const meta = {
  title: "retro/StageHelp",
  component: StageHelp,
  args: { roomState: "vote" },
  argTypes: {
    roomState: {
      control: "inline-radio",
      options: ["warmup", "reflection", "group", "vote", "discuss"],
    },
  },
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div className="relative mt-72 h-12 w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StageHelp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vote: Story = {};
export const Reflection: Story = { args: { roomState: "reflection" } };
