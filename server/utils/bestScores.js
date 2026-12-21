// Fastest finished game per image, from games that have endedAt and playerName.
// Returns a Map of imageId -> { playerName, timeMs }.
export function bestScoresByImage(games) {
	const best = new Map();

	for (const game of games) {
		const timeMs = game.endedAt - game.startedAt;
		const current = best.get(game.imageId);

		if (!current || timeMs < current.timeMs) {
			best.set(game.imageId, { playerName: game.playerName, timeMs });
		}
	}

	return best;
}
