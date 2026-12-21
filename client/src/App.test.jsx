import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App";
import { getImages, startGame } from "./api";

vi.mock("./api", () => ({
	getImages: vi.fn(),
	startGame: vi.fn(),
	submitGuess: vi.fn(),
	submitName: vi.fn(),
	getScores: vi.fn(),
}));

function renderAt(path) {
	render(
		<MemoryRouter initialEntries={[path]}>
			<App />
		</MemoryRouter>,
	);
}

beforeEach(() => {
	vi.clearAllMocks();
	getImages.mockResolvedValue({ images: [] });
	startGame.mockResolvedValue({
		gameId: "game-1",
		image: { id: 1, url: "/images/test.jpg", width: 1000, height: 1000 },
		targets: [],
	});
});

describe("App routing", () => {
	it("shows the image picker at /", async () => {
		renderAt("/");
		expect(
			await screen.findByRole("heading", { name: "Pick a crowd" }),
		).toBeInTheDocument();
	});

	it("starts a game for the slug in the URL", async () => {
		renderAt("/play/grandstand");
		await screen.findByRole("img");
		expect(startGame).toHaveBeenCalledWith("grandstand");
	});

	it("shows a not found page for unknown URLs", () => {
		renderAt("/nope");
		expect(
			screen.getByRole("heading", { name: "Page not found" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Back to the crowds" })).toHaveAttribute(
			"href",
			"/",
		);
	});
});
