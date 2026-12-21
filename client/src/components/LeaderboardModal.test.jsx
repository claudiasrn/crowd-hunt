import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import LeaderboardModal from "./LeaderboardModal";
import { getScores } from "../api";

vi.mock("../api", () => ({
	getScores: vi.fn(),
}));

function renderModal(onPlayAgain = vi.fn()) {
	render(
		<MemoryRouter>
			<LeaderboardModal
				imageId={1}
				gameId="game-1"
				onPlayAgain={onPlayAgain}
			/>
		</MemoryRouter>,
	);
	return onPlayAgain;
}

beforeEach(() => {
	vi.clearAllMocks();
	getScores.mockResolvedValue({
		scores: [{ id: "game-1", playerName: "Claudia", timeMs: 12345 }],
	});
});

describe("LeaderboardModal", () => {
	it("opens as a modal on mount", () => {
		renderModal();
		expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();
	});

	it("shows the leaderboard for the image with the player's entry marked", async () => {
		renderModal();

		expect(await screen.findByRole("listitem")).toHaveTextContent("(you)");
		expect(getScores).toHaveBeenCalledWith(1);
	});

	it("calls onPlayAgain from the play again button", async () => {
		const user = userEvent.setup();
		const onPlayAgain = renderModal();

		await user.click(screen.getByRole("button", { name: "Play again" }));

		expect(onPlayAgain).toHaveBeenCalledTimes(1);
	});

	it("links back to the image picker", () => {
		renderModal();
		expect(screen.getByRole("link", { name: "Choose another crowd" })).toHaveAttribute(
			"href",
			"/",
		);
	});
});
