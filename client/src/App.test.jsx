import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "./App";
import { getImages, startGame, submitGuess, submitName, getScores } from "./api";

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

	it("starts a new game when Play again is clicked", async () => {
		const user = userEvent.setup();
		startGame.mockResolvedValue({
			gameId: "game-1",
			image: { id: 1, url: "/images/test.jpg", width: 1000, height: 1000 },
			targets: [{ id: 1, name: "yellow-cap", thumbnail: "/images/targets/yellow-cap.jpg" }],
		});
		submitGuess.mockResolvedValue({
			correct: true,
			location: { x: 0.5, y: 0.5 },
			finished: true,
			timeMs: 5000,
		});
		submitName.mockResolvedValue({ playerName: "Claudia", timeMs: 5000 });
		getScores.mockResolvedValue({ scores: [] });

		renderAt("/play/front-row");

		const image = await screen.findByAltText("A large crowd of spectators at a race");
		fireEvent.click(image, { clientX: 0, clientY: 0 });
		await user.click(screen.getByRole("button", { name: "yellow-cap" }));
		await user.type(await screen.findByLabelText("Name for the leaderboard"), "Claudia");
		await user.click(screen.getByRole("button", { name: "Save score" }));
		await user.click(await screen.findByRole("button", { name: "Play again" }));

		expect(startGame).toHaveBeenCalledTimes(2);
		expect(startGame).toHaveBeenLastCalledWith("front-row");
		// the new game starts with nothing found
		expect(await screen.findByAltText("yellow-cap")).toBeInTheDocument();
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
