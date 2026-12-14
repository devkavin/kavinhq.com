import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { vi } from "vitest";
import CaseStudyPage from "../src/pages/CaseStudyPage";
import { projectList } from "./fixtures/projects";

test("case study renders build story, stack, gallery and adjacent projects", async () => {
  vi.stubGlobal("fetch", vi.fn((url) => Promise.resolve(new Response(JSON.stringify(String(url).endsWith("/apexmetrics") ? projectList[0] : projectList), { status: 200, headers: { "Content-Type": "application/json" } }))));
  render(<HelmetProvider><MemoryRouter initialEntries={["/portfolio/apexmetrics"]}><Routes><Route path="/portfolio/:slug" element={<CaseStudyPage />}/></Routes></MemoryRouter></HelmetProvider>);
  await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "ApexMetrics" })).toBeInTheDocument());
  expect(screen.getByText("A complex starting point.")).toBeInTheDocument();
  expect(screen.getByText("A clear finished system.")).toBeInTheDocument();
  expect(screen.getByTestId("stack-react")).toBeInTheDocument();
  expect(screen.getByTestId("case-whatsapp")).toHaveAttribute("href", expect.stringContaining("ApexMetrics"));
  expect(screen.getByTestId("project-next")).toHaveTextContent("Vanguard");
  expect(screen.getAllByTestId(/gallery-image-/)).toHaveLength(2);
  fireEvent.error(screen.getByAltText("ApexMetrics hero view"));
  expect(screen.getByText("Preview unavailable")).toBeInTheDocument();
});

test("missing case study renders an elegant not found state", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ detail: "Project not found" }), { status: 404, headers: { "Content-Type": "application/json" } })));
  render(<HelmetProvider><MemoryRouter initialEntries={["/portfolio/missing"]}><Routes><Route path="/portfolio/:slug" element={<CaseStudyPage />}/></Routes></MemoryRouter></HelmetProvider>);
  await waitFor(() => expect(screen.getByText("PROJECT NOT FOUND")).toBeInTheDocument());
});

test("case studies select responsive image variants for bundled screenshots", async () => {
  const project = {
    ...projectList[0],
    image_url: "https://www.kavinhq.com/project-media/cake-studio-cover.png",
    gallery: ["/project-media/cake-studio-home.png", "https://example.test/project-media/cake-studio-home.png"],
  };
  vi.stubGlobal("fetch", vi.fn((url) => Promise.resolve(new Response(JSON.stringify(String(url).endsWith("/apexmetrics") ? project : [project])))));
  render(<HelmetProvider><MemoryRouter initialEntries={["/portfolio/apexmetrics"]}><Routes><Route path="/portfolio/:slug" element={<CaseStudyPage />} /></Routes></MemoryRouter></HelmetProvider>);

  const cover = await screen.findByAltText("ApexMetrics hero view");
  expect(cover).toHaveAttribute("srcset", expect.stringContaining("/project-media/cake-studio-cover-1440.webp 1440w"));
  expect(cover.parentElement.querySelector('source[type="image/avif"]')).toHaveAttribute("srcset", expect.stringContaining("/project-media/cake-studio-cover-1440.avif 1440w"));
  expect(cover).toHaveAttribute("fetchpriority", "high");
  const screenshot = screen.getByAltText("ApexMetrics detail 1");
  expect(screenshot).toHaveAttribute("srcset", expect.stringContaining("/project-media/cake-studio-home-720.webp 720w"));
  expect(screenshot).toHaveAttribute("loading", "lazy");
  expect(screen.getByAltText("ApexMetrics detail 2")).toHaveAttribute("src", project.gallery[1]);
});

test("case study still renders when adjacent project navigation fails", async () => {
  vi.stubGlobal("fetch", vi.fn((url) => Promise.resolve(String(url).endsWith("/apexmetrics")
    ? new Response(JSON.stringify(projectList[0]), { status: 200, headers: { "Content-Type": "application/json" } })
    : new Response(JSON.stringify({ detail: "Unavailable" }), { status: 503, headers: { "Content-Type": "application/json" } }))));
  render(<HelmetProvider><MemoryRouter initialEntries={["/portfolio/apexmetrics"]}><Routes><Route path="/portfolio/:slug" element={<CaseStudyPage />}/></Routes></MemoryRouter></HelmetProvider>);
  await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "ApexMetrics" })).toBeInTheDocument());
  expect(screen.queryByText("PROJECT NOT FOUND")).not.toBeInTheDocument();
});

test("operational project failures show a retry state instead of a false 404", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ detail: "Temporarily unavailable" }), { status: 503, headers: { "Content-Type": "application/json" } })));
  render(<HelmetProvider><MemoryRouter initialEntries={["/portfolio/apexmetrics"]}><Routes><Route path="/portfolio/:slug" element={<CaseStudyPage />}/></Routes></MemoryRouter></HelmetProvider>);
  await waitFor(() => expect(screen.getByText("PROJECT UNAVAILABLE")).toBeInTheDocument());
  expect(screen.getByTestId("case-retry")).toBeInTheDocument();
  expect(screen.queryByText("PROJECT NOT FOUND")).not.toBeInTheDocument();
});
