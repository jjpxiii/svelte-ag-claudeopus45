import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/svelte";
import RandomCharacter from "$lib/components/RandomCharacter.svelte";
import type { Character } from "$lib/types/character";

const mockCharacter: Character = {
  id: 1,
  age: 39,
  birthdate: "1956-05-12",
  gender: "Male",
  name: "Homer Simpson",
  occupation: "Safety Inspector",
  portrait_path: "/character/1.webp",
  phrases: ["Doh!"],
  status: "Alive",
};

describe("RandomCharacter", () => {
  it("should render character name", () => {
    render(RandomCharacter, { props: { character: mockCharacter } });
    expect(screen.getByText("Homer Simpson")).toBeDefined();
  });

  it("should render character occupation", () => {
    render(RandomCharacter, { props: { character: mockCharacter } });
    expect(screen.getByText("Safety Inspector")).toBeDefined();
  });

  it("should render character status", () => {
    render(RandomCharacter, { props: { character: mockCharacter } });
    expect(screen.getByText("Alive")).toBeDefined();
  });

  it("should render character image with correct alt text", () => {
    render(RandomCharacter, { props: { character: mockCharacter } });
    const img = screen.getByAltText("Homer Simpson");
    expect(img).toBeDefined();
  });

  it("should handle unknown occupation", () => {
    const charWithNoOccupation = { ...mockCharacter, occupation: "" };
    render(RandomCharacter, { props: { character: charWithNoOccupation } });
    expect(screen.getByText("Unknown occupation")).toBeDefined();
  });
});
