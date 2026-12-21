import { bestScoresByImage } from "./bestScores.js";

function game(imageId, playerName, ms) {
	const startedAt = new Date("2026-01-01T00:00:00Z");
	return { imageId, playerName, startedAt, endedAt: new Date(startedAt.getTime() + ms) };
}

describe("bestScoresByImage", () => {
	test("returns an empty map for no games", () => {
		expect(bestScoresByImage([]).size).toBe(0);
	});

	test("keeps the fastest game per image", () => {
		const best = bestScoresByImage([
			game(1, "Ana", 30000),
			game(1, "Claudia", 12000),
			game(2, "Luis", 50000),
		]);

		expect(best.get(1)).toEqual({ playerName: "Claudia", timeMs: 12000 });
		expect(best.get(2)).toEqual({ playerName: "Luis", timeMs: 50000 });
	});
});
