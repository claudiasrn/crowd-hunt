import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { startGame, submitGuess, submitName, getScores, getImages } from "./api";

function respond(status, body) {
	return {
		ok: status >= 200 && status < 300,
		status,
		json: () =>
			body === undefined ? Promise.reject(new Error("not json")) : Promise.resolve(body),
	};
}

let fetchMock;

beforeEach(() => {
	fetchMock = vi.fn();
	vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("api", () => {
	it("returns the parsed JSON on success", async () => {
		fetchMock.mockResolvedValue(respond(200, { images: [] }));

		await expect(getImages()).resolves.toEqual({ images: [] });
	});

	it("sends JSON with the right method, path and body", async () => {
		fetchMock.mockResolvedValue(respond(200, { correct: false }));

		await submitGuess("game-1", 3, 0.25, 0.75);

		const [url, options] = fetchMock.mock.calls[0];
		expect(url).toMatch(/\/games\/game-1\/guesses$/);
		expect(options.method).toBe("POST");
		expect(options.headers["Content-Type"]).toBe("application/json");
		expect(JSON.parse(options.body)).toEqual({ characterId: 3, x: 0.25, y: 0.75 });
	});

	it("starts a game by slug", async () => {
		fetchMock.mockResolvedValue(respond(201, { gameId: "game-1" }));

		await startGame("front-row");

		const [url, options] = fetchMock.mock.calls[0];
		expect(url).toMatch(/\/games$/);
		expect(JSON.parse(options.body)).toEqual({ slug: "front-row" });
	});

	it("uses PATCH for the name and GET for scores", async () => {
		fetchMock.mockResolvedValue(respond(200, {}));

		await submitName("game-1", "Claudia");
		await getScores(2);

		expect(fetchMock.mock.calls[0][1].method).toBe("PATCH");
		expect(fetchMock.mock.calls[1][0]).toMatch(/\/images\/2\/scores$/);
		expect(fetchMock.mock.calls[1][1].method).toBeUndefined();
	});

	it("throws the server's message on an error", async () => {
		fetchMock.mockResolvedValue(respond(409, { message: "Name already submitted" }));

		await expect(submitName("game-1", "Claudia")).rejects.toThrow("Name already submitted");
	});

	it("throws the first validation error message", async () => {
		fetchMock.mockResolvedValue(
			respond(400, { errors: [{ msg: "slug must be a string" }, { msg: "other" }] }),
		);

		await expect(startGame(123)).rejects.toThrow("slug must be a string");
	});

	it("falls back to a generic message when the error isn't JSON", async () => {
		fetchMock.mockResolvedValue(respond(500, undefined));

		await expect(getImages()).rejects.toThrow("Request failed");
	});

	it("lets network failures through", async () => {
		fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));

		await expect(getImages()).rejects.toThrow("Failed to fetch");
	});
});
