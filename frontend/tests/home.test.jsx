import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import HomePage from "../src/pages/HomePage";
import { projectList } from "./fixtures/projects";

const projects = [{
  id: 1, title: "ApexMetrics SaaS Dashboard", slug: "apexmetrics-saas-dashboard", description: "Realtime analytics made clear.", category: "Custom Apps & Fixing", image_url: "https://images.unsplash.com/photo.jpg", live_url: "https://apex.kavinhq.com", gallery: [], story: "Challenge.\n\nResult.", stack: "React, FastAPI", year: 2025, featured: true, sort_order: 1, created_at: "2026-01-01T00:00:00Z",
}];

test("home page presents the complete project path", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(projects), { status: 200, headers: { "Content-Type": "application/json" } })));
  render(<HelmetProvider><MemoryRouter><HomePage /></MemoryRouter></HelmetProvider>);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Bring in customers. Simplify daily work.");
  expect(screen.queryByRole("link", { name: "Scroll to selected work" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Discuss your project" })).toHaveAttribute("href", "/contact");
  const workExamples = within(screen.getByRole("complementary", { name: "Examples of my work" }));
  const cakePreview = workExamples.getByRole("img", { name: "The Cake Studio website" });
  expect(cakePreview).toHaveAttribute("srcset", expect.stringContaining("cake-studio-hero-528.webp 528w"));
  expect(cakePreview.parentElement.querySelector('source[type="image/avif"]')).toHaveAttribute("srcset", expect.stringContaining("cake-studio-hero-528.avif 528w"));
  expect(workExamples.getByRole("img", { name: "Pennywise finance app" })).toBeInTheDocument();
  expect(screen.getByTestId("hero-cta-portfolio")).toHaveAttribute("href", "/portfolio");
  expect(screen.getAllByTestId(/service-card-/)).toHaveLength(8);
  expect(screen.getAllByTestId(/process-step-/)).toHaveLength(4);
  expect(screen.getAllByTestId(/trust-item-/)).toHaveLength(3);
  await waitFor(() => expect(screen.getByText("ApexMetrics SaaS Dashboard")).toBeInTheDocument());
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining("featured=true"), expect.anything());
});

test("featured work changes the displayed case study with next and previous controls", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(projectList))));
  render(<HelmetProvider><MemoryRouter><HomePage /></MemoryRouter></HelmetProvider>);

  const carousel = await screen.findByRole("region", { name: "Featured projects" });
  const next = within(carousel).getByRole("button", { name: "Next project" });
  const previous = within(carousel).getByRole("button", { name: "Previous project" });
  expect(previous).toHaveAttribute("aria-disabled", "true");
  expect(within(carousel).getByRole("link", { name: "View case study" })).toHaveAttribute("href", "/portfolio/apexmetrics");
  next.focus();
  fireEvent.click(next);
  expect(within(carousel).getByRole("link", { name: "View case study" })).toHaveAttribute("href", "/portfolio/vanguard");
  expect(next).toHaveAttribute("aria-disabled", "true");
  expect(next).toHaveFocus();
  fireEvent.click(next);
  expect(within(carousel).getByText("2 / 2")).toBeInTheDocument();
  fireEvent.click(previous);
  expect(within(carousel).getByText("1 / 2")).toBeInTheDocument();
  const slides = within(carousel).getByRole("list", { name: "Project slides" });
  fireEvent.keyDown(slides, { key: "End" });
  expect(within(carousel).getByRole("link", { name: "View case study" })).toHaveAttribute("href", "/portfolio/vanguard");
  fireEvent.keyDown(slides, { key: "Home" });
  expect(within(carousel).getByRole("link", { name: "View case study" })).toHaveAttribute("href", "/portfolio/apexmetrics");
});

test("FAQ opens the requested answer and closes the previous answer", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("[]")));
  render(<HelmetProvider><MemoryRouter><HomePage /></MemoryRouter></HelmetProvider>);

  const cost = screen.getByRole("button", { name: "What affects the cost of a project?" });
  const ownership = screen.getByRole("button", { name: "Will I own the website?" });
  const icon = ownership.querySelector(".faq-toggle-stem");
  expect(icon).toBeInTheDocument();
  expect(cost).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(ownership);
  expect(cost).toHaveAttribute("aria-expanded", "false");
  expect(ownership).toHaveAttribute("aria-expanded", "true");
  expect(ownership.querySelector(".faq-toggle-stem")).toBe(icon);
  await waitFor(() => expect(screen.getByText(/you receive the website and the access/i)).toBeVisible());
  fireEvent.click(ownership);
  expect(ownership).toHaveAttribute("aria-expanded", "false");
});
