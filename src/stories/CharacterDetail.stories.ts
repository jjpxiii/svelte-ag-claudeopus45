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
