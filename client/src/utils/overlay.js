// Sizes are measured in pixels of the original photo, so they match the server.
// The server accepts clicks within 100px of a character's center -> 200px box.
export const HIT_DIAMETER_PX = 200;
export const MARKER_DIAMETER_PX = 160;

function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}

// Center for a square box (or circle) of the given size (fraction of the image width),
// moved just enough that the whole box stays inside the image.
export function keepInside(x, y, size, image) {
	const halfX = size / 2;
	// the box is square, so its height as a fraction of the image height is larger
	const halfY = (size / 2) * (image.width / image.height);
	return {
		x: clamp(x, halfX, 1 - halfX),
		y: clamp(y, halfY, 1 - halfY),
	};
}

// Pixel position for the menu: beside the target box, flipped to the left if it
// doesn't fit on the right, and always kept inside the board.
export function placeMenu({ x, y, board, menu, offset }) {
	const clickX = x * board.width;
	const clickY = y * board.height;

	let left = clickX + offset;
	if (left + menu.width > board.width) {
		left = clickX - offset - menu.width;
	}

	return {
		left: clamp(left, 0, Math.max(0, board.width - menu.width)),
		top: clamp(clickY - menu.height / 2, 0, Math.max(0, board.height - menu.height)),
	};
}
