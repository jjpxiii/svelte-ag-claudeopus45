import type { Meta, StoryObj } from "@storybook/svelte";
import CharacterCard from "$lib/components/CharacterCard.svelte";

const meta = {
  title: "Components/CharacterCard",
  component: CharacterCard,
  tags: ["autodocs"],
  argTypes: {
    character: { control: "object" },
  },
} satisfies Meta<CharacterCard>;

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
      phrases: ["Doh!"],
    },
  },
};

export const LongOccupation: Story = {
  args: {
    character: {
      id: 4,
      name: "Lisa Simpson",
      occupation:
        "Student at Springfield Elementary School, CTU Agent, Hall-monitor, Member of PETA",
      age: 8,
      gender: "Female",
      status: "Alive",
      portrait_path: "/character/4.webp",
      birthdate: "1982-05-09",
      phrases: ["Bart!"],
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
      phrases: ["Hmm..."],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Hover over the card to see the favorite button appear (on desktop).",
      },
    },
  },
};

export const DeadCharacter: Story = {
  args: {
    character: {
      id: 100,
      name: "Maude Flanders",
      occupation: "Homemaker",
      age: null,
      gender: "Female",
      status: "Dead",
      portrait_path: "/character/100.webp",
      birthdate: null,
      phrases: [],
    },
  },
};
