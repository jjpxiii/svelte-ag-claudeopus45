import type { Meta, StoryObj } from "@storybook/svelte";
import TypeaheadSearch from "$lib/components/TypeaheadSearch.svelte";

const meta = {
  title: "Components/TypeaheadSearch",
  component: TypeaheadSearch,
  tags: ["autodocs"],
  argTypes: {
    suggestions: { control: "object" },
    placeholder: { control: "text" },
  },
} satisfies Meta<TypeaheadSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockSuggestions = [
  {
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
  {
    id: 3,
    name: "Bart Simpson",
    occupation: "Student",
    age: 10,
    gender: "Male",
    status: "Alive",
    portrait_path: "/character/3.webp",
    birthdate: "1980-02-23",
    phrases: ["Eat my shorts!"],
  },
];

export const Default: Story = {
  args: {
    suggestions: mockSuggestions,
    placeholder: "Type to search...",
  },
};

export const Empty: Story = {
  args: {
    suggestions: [],
    placeholder: "No suggestions available",
  },
};
