import type { Meta, StoryObj } from "@storybook/svelte";
import FavoritesPage from "../routes/favorites/+page.svelte";

const meta = {
  title: "Pages/FavoritesPage",
  component: FavoritesPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The favorites page displays all characters that have been marked as favorites. It includes loading, error, and empty states.",
      },
    },
  },
} satisfies Meta<FavoritesPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Empty state shown when no characters have been favorited. Encourages users to start adding favorites.",
      },
    },
  },
};

export const WithFavorites: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Page showing multiple favorite characters. To see this state, favorite some characters first by clicking the heart icon on character cards or detail pages.",
      },
    },
  },
};

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story: "Loading state shown while fetching favorite character data from the API.",
      },
    },
  },
};
