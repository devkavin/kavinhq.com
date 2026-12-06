import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hero from "../src/components/home/Hero";
import CustomCursor from "../src/components/motion/CustomCursor";
import MagneticButton from "../src/components/motion/MagneticButton";
import ToolsStrip from "../src/components/home/ToolsStrip";
import ScrambleLabel from "../src/components/motion/ScrambleLabel";
import SpotlightCard from "../src/components/motion/SpotlightCard";
import { ReducedMotionProvider } from "../src/context/ReducedMotionContext";

function setReducedMotion(matches) {
  window.matchMedia = (query) => ({
    matches: query.includes("prefers-reduced-motion") ? matches : true,
    media: query,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
}

test("reduced motion removes the custom cursor and keeps scramble text stable", () => {
  setReducedMotion(true);
  const { container } = render(<ReducedMotionProvider><CustomCursor /><ScrambleLabel text="01 / SELECTED WORK" /></ReducedMotionProvider>);
  expect(container.querySelector(".cursor-dot")).not.toBeInTheDocument();
  expect(screen.getByText("01 / SELECTED WORK")).toBeInTheDocument();
});

test("reduced motion renders every hero line in its final position", () => {
  setReducedMotion(true);
  const { container } = render(<ReducedMotionProvider><MemoryRouter><Hero /></MemoryRouter></ReducedMotionProvider>);
  const lines = [...container.querySelectorAll(".heading-mask > span")];
  expect(lines).toHaveLength(2);
  expect(screen.getByRole("complementary", { name: "Examples of my work" })).toBeInTheDocument();
  expect(screen.getByText("Colombo, Sri Lanka")).toBeInTheDocument();
  expect(lines.every((line) => !line.style.transform || line.style.transform === "none")).toBe(true);
});

test("magnetic wrapper preserves keyboard button activation", () => {
  setReducedMotion(false);
  let activated = false;
  render(<MagneticButton><button onClick={() => { activated = true; }}>Start</button></MagneticButton>);
  fireEvent.click(screen.getByRole("button", { name: "Start" }));
  expect(activated).toBe(true);
});

test("the tools strip exposes one scroll path and carousel controls without playback", () => {
  const { container } = render(<ToolsStrip />);
  const strip = within(screen.getByRole("region", { name: "Tools I work with" }));
  expect(strip.getByRole("button", { name: "Previous tools" })).toBeInTheDocument();
  expect(strip.getByRole("button", { name: "Next tools" })).toBeInTheDocument();
  expect(strip.queryByRole("button", { name: /play|pause/i })).not.toBeInTheDocument();
  expect(container.querySelectorAll(".tool-route-fill")).toHaveLength(1);
  expect(strip.getAllByRole("listitem")).toHaveLength(8);
  expect(strip.getAllByText("React")).toHaveLength(1);
});

test("spotlight card records local pointer coordinates", () => {
  render(<SpotlightCard data-testid="spotlight-card">Content</SpotlightCard>);
  const card = screen.getByTestId("spotlight-card");
  fireEvent.mouseEnter(card);
  fireEvent.mouseMove(card, { clientX: 40, clientY: 25 });
  expect(card.style.getPropertyValue("--mx")).toBe("40px");
  expect(card.style.getPropertyValue("--my")).toBe("25px");
});
