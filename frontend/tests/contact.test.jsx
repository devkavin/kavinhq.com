import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, vi } from "vitest";
import ContactPage from "../src/pages/ContactPage";
import { suggestBudgetCurrency } from "../src/lib/budgetCurrency";

afterEach(() => vi.restoreAllMocks());

test.each([
  ["Asia/Colombo", ["en-US"], "LKR"],
  ["America/Toronto", ["en"], "CAD"],
  ["Asia/Tokyo", ["en"], "JPY"],
  ["UTC", ["de-DE"], "EUR"],
  ["UTC", ["en"], ""],
])("suggests a budget currency for %s and %j", (zone, locales, expected) => {
  expect(suggestBudgetCurrency(zone, locales)).toBe(expected);
});

test("contact form updates preview and opens a composed WhatsApp message", () => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue({ timeZone: "Asia/Colombo" });
  render(<HelmetProvider><MemoryRouter><ContactPage /></MemoryRouter></HelmetProvider>);
  expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Let’s build yours.");
  fireEvent.submit(screen.getByTestId("contact-form"));
  expect(screen.getByRole("alert")).toHaveTextContent("Tell me your name and a little about the project.");
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Maya" } });
  fireEvent.click(screen.getByRole("radio", { name: "Landing Page" }));
  const currency = screen.getByRole("combobox", { name: "Budget currency" });
  expect(currency).toHaveValue("LKR");
  expect(screen.getByTestId("whatsapp-preview")).not.toHaveTextContent("Budget:");
  fireEvent.change(screen.getByLabelText(/Budget amount/i), { target: { value: "2.500,50" } });
  fireEvent.change(currency, { target: { value: "EUR" } });
  fireEvent.change(screen.getByLabelText("Project brief"), { target: { value: "Launch a focused product page in October." } });
  expect(screen.getByTestId("whatsapp-preview")).toHaveTextContent("Maya");
  expect(screen.getByTestId("whatsapp-preview")).toHaveTextContent("Budget: EUR 2.500,50");
  expect(screen.getByText("Delivered")).toBeInTheDocument();
  fireEvent.submit(screen.getByTestId("contact-form"));
  expect(open).toHaveBeenCalledWith(expect.stringContaining("wa.me/15550192834"), "_blank", "noopener,noreferrer");
  expect(decodeURIComponent(open.mock.calls[0][0])).toContain("Launch a focused product page in October.");
  expect(decodeURIComponent(open.mock.calls[0][0])).toContain("Budget: EUR 2.500,50");
});

test("contact form can send a brief with the budget left blank", () => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  render(<HelmetProvider><MemoryRouter><ContactPage /></MemoryRouter></HelmetProvider>);
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Maya" } });
  fireEvent.change(screen.getByLabelText("Project brief"), { target: { value: "A new website." } });
  fireEvent.submit(screen.getByTestId("contact-form"));
  expect(open).toHaveBeenCalledTimes(1);
  expect(decodeURIComponent(open.mock.calls[0][0])).not.toContain("Budget:");
});
