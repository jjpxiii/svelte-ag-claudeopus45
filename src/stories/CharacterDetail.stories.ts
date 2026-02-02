import type { Meta, StoryObj } from "@storybook/svelte";
import CharacterDetail from "$lib/components/CharacterDetail.svelte";

const meta = {
  title: "Components/CharacterDetail",
  component: CharacterDetail,
  tags: ["autodocs"],
  argTypes: {
    character: { control: "object" },
  },
} satisfies Meta<CharacterDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    character: {
      id: 1,
      name: "Homer Simpson",
      occupation: "Safety Inspector",
      age: 39,
      gender: "Male",
      status: "Alive",
      portrait_path: "/character/1.webp",
      birthdate: "1956-05-12",
      phrases: [
        "Doh!",
        "Why you little...!",
        "Woo-hoo!",
        "Mmm... (food)... *drooling*",
        "Stupid Flanders!",
      ],
    },
  },
};

export const WithFavoriteButton: Story = {
  args: {
    character: {
      id: 2,
      name: "Marge Simpson",
      occupation: "Homemaker",
      age: 36,
      gender: "Female",
      status: "Alive",
      portrait_path: "/character/2.webp",
      birthdate: "1956-03-19",
      phrases: ["Hmm...", "Don't make me get the hose!"],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Character detail view with favorite button visible at bottom-left of image.",
      },
    },
  },
};

export const NoPhrases: Story = {
  args: {
    character: {
      id: 3,
      name: "Bart Simpson",
      occupation: "Student",
      age: 10,
      gender: "Male",
      status: "Alive",
      portrait_path: "/character/3.webp",
      birthdate: "1980-04-01",
      phrases: [],
    },
  },
};
