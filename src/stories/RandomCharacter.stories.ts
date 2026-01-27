import type { Meta, StoryObj } from "@storybook/svelte";
import RandomCharacter from "$lib/components/RandomCharacter.svelte";

const meta = {
  title: "Components/RandomCharacter",
  component: RandomCharacter,
  tags: ["autodocs"],
  argTypes: {
    character: { control: "object" },
  },
} satisfies Meta<RandomCharacter>;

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

export const DeadStatus: Story = {
  args: {
    character: {
      id: 20,
      name: "Edna Krabappel",
      occupation: "Teacher",
      age: null,
      gender: "Female",
      status: "Deceased",
      portrait_path: "/character/20.webp",
      birthdate: null,
      phrases: ["Ha!"],
    },
  },
};
