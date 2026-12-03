import type { Meta, StoryObj } from "@storybook/react-vite";
import { StageDial } from "./StageDial";

const meta = {
  title: "retro/StageDial",
  component: StageDial,
  args: { roomState: "group", hasWarmup: true },
  argTypes: {
    roomState: {
      control: "inline-radio",
      options: ["warmup", "reflection", "group", "vote", "discuss"],
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-walnut p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StageDial>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {};
export const FirstStage: Story = { args: { roomState: "warmup" } };
export const WithoutWarmup: Story = {
  args: { roomState: "reflection", hasWarmup: false },
};
export const LastStage: Story = { args: { roomState: "discuss" } };
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
