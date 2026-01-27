import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/svelte";
import CharacterDetail from "$lib/components/CharacterDetail.svelte";
import type { Character } from "$lib/types/character";

const mockCharacter: Character = {
  id: 1,
  age: 39,
  birthdate: "1956-05-12",
  gender: "Male",
  name: "Homer Simpson",
  occupation: "Safety Inspector",
  portrait_path: "/character/1.webp",
  phrases: ["Doh!", "Woo-hoo!"],
  status: "Alive",
};

describe("CharacterDetail", () => {
  it("should render character name", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    expect(screen.getByText("Homer Simpson")).toBeDefined();
  });

  it("should render character occupation", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    expect(screen.getByText("Safety Inspector")).toBeDefined();
  });

  it("should render character age", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    expect(screen.getByText("39 years old")).toBeDefined();
  });

  it("should render character gender", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    expect(screen.getByText("Male")).toBeDefined();
  });

  it("should render character phrases", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    expect(screen.getByText('"Doh!"')).toBeDefined();
    expect(screen.getByText('"Woo-hoo!"')).toBeDefined();
  });

  it("should render back to home link", () => {
    render(CharacterDetail, { props: { character: mockCharacter } });
    const link = screen.getByText("Back to Home");
    expect(link.closest("a")?.getAttribute("href")).toBe("/");
  });
});
