import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ImagePicker from "./ImagePicker";
import { getImages } from "../api";

vi.mock("../api", () => ({
	getImages: vi.fn(),
}));

const IMAGES = [
	{ id: 1, name: "Front Row", url: "/images/front-row.jpg" },
	{ id: 2, name: "Grandstand", url: "/images/grandstand.jpg" },
];

beforeEach(() => {
	vi.clearAllMocks();
});

describe("ImagePicker", () => {
	it("shows a loading message while fetching", () => {
		getImages.mockReturnValue(new Promise(() => {}));
		render(<ImagePicker onSelect={() => {}} />);

		expect(screen.getByText("Loading…")).toBeInTheDocument();
	});

	it("renders one button per image", async () => {
		getImages.mockResolvedValue({ images: IMAGES });
		render(<ImagePicker onSelect={() => {}} />);

		expect(
			await screen.findByRole("button", { name: "Front Row" }),
		).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Grandstand" })).toBeInTheDocument();
	});

	it("calls onSelect with the clicked image", async () => {
		const user = userEvent.setup();
		const onSelect = vi.fn();
		getImages.mockResolvedValue({ images: IMAGES });
		render(<ImagePicker onSelect={onSelect} />);

		await user.click(await screen.findByRole("button", { name: "Grandstand" }));

		expect(onSelect).toHaveBeenCalledTimes(1);
		expect(onSelect).toHaveBeenCalledWith(IMAGES[1]);
	});

	it("shows an error if the images can't be loaded", async () => {
		getImages.mockRejectedValue(new Error("Server down"));
		render(<ImagePicker onSelect={() => {}} />);

		expect(
			await screen.findByText("Couldn't load the images: Server down"),
		).toBeInTheDocument();
	});
});
