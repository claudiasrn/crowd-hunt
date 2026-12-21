import { describe, it, expect } from "vitest";
import { placeMenu, keepInside } from "./overlay";

const IMAGE = { width: 1000, height: 500 };

describe("keepInside", () => {
	it("leaves a box away from the edges where it is", () => {
		expect(keepInside(0.5, 0.5, 0.1, IMAGE)).toEqual({ x: 0.5, y: 0.5 });
	});

	it("moves a box at the left edge inside", () => {
		expect(keepInside(0, 0.5, 0.1, IMAGE).x).toBeCloseTo(0.05);
	});

	it("moves a box at the bottom edge inside, using the image's aspect ratio", () => {
		// 0.1 of the width is 100px = 0.2 of the 500px height, so half is 0.1
		expect(keepInside(0.5, 1, 0.1, IMAGE).y).toBeCloseTo(0.9);
	});
});

describe("placeMenu", () => {
	const board = { width: 1000, height: 500 };
	const menu = { width: 70, height: 200 };
	const offset = 30;

	it("goes to the right of the click when it fits", () => {
		expect(placeMenu({ x: 0.5, y: 0.5, board, menu, offset })).toEqual({
			left: 530,
			top: 150,
		});
	});

	it("flips to the left near the right edge", () => {
		expect(placeMenu({ x: 0.95, y: 0.5, board, menu, offset }).left).toBe(850);
	});

	it("stays inside the top and bottom edges", () => {
		expect(placeMenu({ x: 0.5, y: 0.01, board, menu, offset }).top).toBe(0);
		expect(placeMenu({ x: 0.5, y: 0.99, board, menu, offset }).top).toBe(300);
	});

	it("never goes left of the board", () => {
		const wide = { width: 600, height: 100 };
		expect(placeMenu({ x: 0.5, y: 0.5, board, menu: wide, offset }).left).toBe(0);
	});
});
