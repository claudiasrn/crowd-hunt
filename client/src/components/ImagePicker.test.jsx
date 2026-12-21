import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ImagePicker from "./ImagePicker";
import { getImages } from "../api";

vi.mock("../api", () => ({
	getImages: vi.fn(),
}));

const IMAGES = [
	{
		id: 1,
		name: "Front Row",
		slug: "front-row",
		url: "/images/front-row.jpg",
		bestScore: { playerName: "Claudia", timeMs: 18700 },
	},
	{
		id: 2,
		name: "Grandstand",
		slug: "grandstand",
		url: "/images/grandstand.jpg",
		bestScore: null,
	},
];

function renderPicker() {
	render(
		<MemoryRouter>
			<ImagePicker />
		</MemoryRouter>,
	);
}

beforeEach(() => {
	vi.clearAllMocks();
});

describe("ImagePicker", () => {
	it("shows a loading message while fetching", () => {
		getImages.mockReturnValue(new Promise(() => {}));
		renderPicker();

		expect(screen.getByText("Loading…")).toBeInTheDocument();
	});

	it("links each image to its play page by slug", async () => {
		getImages.mockResolvedValue({ images: IMAGES });
		renderPicker();

		expect(
			await screen.findByRole("link", { name: "Front Row" }),
		).toHaveAttribute("href", "/play/front-row");
		expect(screen.getByRole("link", { name: "Grandstand" })).toHaveAttribute(
			"href",
			"/play/grandstand",
		);
	});

	it("shows each image's best score", async () => {
		getImages.mockResolvedValue({ images: IMAGES });
		renderPicker();

		expect(await screen.findByText("Best: Claudia, 18.7s")).toBeInTheDocument();
		expect(screen.getByText("No scores yet")).toBeInTheDocument();
	});

	it("shows an error if the images can't be loaded", async () => {
		getImages.mockRejectedValue(new Error("Server down"));
		renderPicker();

		expect(
			await screen.findByText("Couldn't load the images: Server down"),
		).toBeInTheDocument();
	});
});
