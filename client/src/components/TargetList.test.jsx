import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import TargetList from "./TargetList";

const TARGETS = [
	{ id: 1, name: "yellow-cap", thumbnail: "/images/targets/yellow-cap.jpg" },
	{ id: 2, name: "big-curls", thumbnail: "/images/targets/big-curls.jpg" },
];

describe("TargetList", () => {
	it("shows a thumbnail for every target", () => {
		render(<TargetList targets={TARGETS} foundIds={new Set()} />);

		const list = screen.getByRole("list", { name: "People to find" });
		expect(within(list).getAllByRole("img")).toHaveLength(2);
		expect(screen.getByAltText("yellow-cap")).toHaveAttribute(
			"src",
			"/images/targets/yellow-cap.jpg",
		);
	});

	it("marks found targets", () => {
		render(<TargetList targets={TARGETS} foundIds={new Set([2])} />);

		expect(screen.getByAltText("big-curls (found)")).toBeInTheDocument();
		expect(screen.getByAltText("yellow-cap")).toBeInTheDocument();
	});
});
