// @vitest-environment jsdom
// Page test: the server calls are replaced by fakes (vi.mock), so the test runs without a server.
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

vi.mock("../src/api", () => ({
  fetchPlants: vi.fn(async () => [
    { id: 1, name: "Fern", intervalDays: 7, lastWatered: "2026-12-01", due: true },
    { id: 2, name: "Cactus", intervalDays: 14, lastWatered: "2026-12-10", due: false },
  ]),
  addPlant: vi.fn(async (name: string, intervalDays: number) => ({
    id: 3,
    name,
    intervalDays,
    lastWatered: "2026-12-10",
    due: false,
  })),
  waterPlant: vi.fn(async (id: number) => ({
    id,
    name: "Fern",
    intervalDays: 7,
    lastWatered: "2026-12-10",
    due: false,
  })),
}));

afterEach(cleanup);

describe("PlantWater page", () => {
  it("lists the plants from the server", async () => {
    render(<App />);
    expect(await screen.findByText("Fern")).toBeTruthy();
    expect(screen.getByText("Cactus")).toBeTruthy();
  });

  it("adds a plant from the form", async () => {
    render(<App />);
    await screen.findByText("Fern");

    fireEvent.change(screen.getByLabelText("Plant name"), { target: { value: "Basil" } });
    fireEvent.change(screen.getByLabelText("Watering interval (days)"), { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "Add plant" }));

    expect(await screen.findByText("Basil")).toBeTruthy();
  });

  it("waters a plant so it leaves the due list", async () => {
    render(<App />);
    await screen.findByText("Fern");
    expect(screen.getByText("due today")).toBeTruthy(); // Fern is due

    fireEvent.click(screen.getByRole("button", { name: "Water Fern" }));

    await waitFor(() => expect(screen.queryByText("due today")).toBeNull());
  });
});
