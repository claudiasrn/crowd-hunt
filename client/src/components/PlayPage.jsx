import { useState } from "react";
import { useParams } from "react-router";
import GameBoard from "./GameBoard";

function PlayPage() {
	const { slug } = useParams();
	const [round, setRound] = useState(0);

	// A new key remounts GameBoard, which starts a fresh game.
	// The slug is part of it so switching crowds also starts a new game.
	return (
		<GameBoard
			key={`${slug}-${round}`}
			slug={slug}
			onPlayAgain={() => setRound((r) => r + 1)}
		/>
	);
}

export default PlayPage;
