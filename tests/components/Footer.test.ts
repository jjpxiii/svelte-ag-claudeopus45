import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/svelte";
import Footer from "$lib/components/Footer.svelte";

describe("Footer", () => {
  it("should render SvelteKit attribution", () => {
    render(Footer);
    expect(screen.getByText("SvelteKit")).toBeDefined();
  });

  it("should render Vite attribution", () => {
    render(Footer);
    expect(screen.getByText("Vite")).toBeDefined();
  });

  it("should render Claude attribution", () => {
    render(Footer);
    expect(screen.getByText("Claude")).toBeDefined();
  });

  it("should have link to The Simpsons API", () => {
    render(Footer);
    const link = screen.getByText("The Simpsons API");
    expect(link.getAttribute("href")).toBe("https://thesimpsonsapi.com");
  });
});
