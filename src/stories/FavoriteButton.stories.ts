import type { Meta, StoryObj } from "@storybook/svelte";
import FavoriteButton from "$lib/components/FavoriteButton.svelte";

const meta = {
  title: "Components/FavoriteButton",
  component: FavoriteButton,
  tags: ["autodocs"],
  argTypes: {
    characterId: { control: "number" },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<FavoriteButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    characterId: 1,
    size: "md",
  },
};

export const Small: Story = {
  args: {
    characterId: 2,
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    characterId: 3,
    size: "lg",
  },
};

export const Favorited: Story = {
  args: {
    characterId: 1,
    size: "md",
  },
  play: async ({ canvasElement }) => {
    // Click the button to favorite it
    const button = canvasElement.querySelector("button");
    if (button) {
      button.click();
    }
  },
};
