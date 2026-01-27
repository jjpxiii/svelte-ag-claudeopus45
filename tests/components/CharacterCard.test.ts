import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/svelte";
import CharacterCard from "$lib/components/CharacterCard.svelte";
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

describe("CharacterCard", () => {
  it("should render character name", () => {
    render(CharacterCard, { props: { character: mockCharacter } });
    expect(screen.getByText("Homer Simpson")).toBeDefined();
  });

  it("should render character occupation", () => {
    render(CharacterCard, { props: { character: mockCharacter } });
    expect(screen.getByText("Safety Inspector")).toBeDefined();
  });

  it("should render character status", () => {
    render(CharacterCard, { props: { character: mockCharacter } });
    expect(screen.getByText("Alive")).toBeDefined();
  });

  it("should have link to character detail page", () => {
    render(CharacterCard, { props: { character: mockCharacter } });
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/character/1");
  });

  it("should render character image", () => {
    render(CharacterCard, { props: { character: mockCharacter } });
    const img = screen.getByAltText("Homer Simpson");
    expect(img).toBeDefined();
  });
});
