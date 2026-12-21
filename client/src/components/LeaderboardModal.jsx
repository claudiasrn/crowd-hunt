import { useEffect, useRef } from "react";
import { Link } from "react-router";
import Leaderboard from "./Leaderboard";

function LeaderboardModal({ imageId, gameId, onPlayAgain }) {
	const dialogRef = useRef(null);

	useEffect(() => {
		dialogRef.current.showModal();
	}, []);

	return (
		<dialog ref={dialogRef} onCancel={(e) => e.preventDefault()}>
			<Leaderboard imageId={imageId} currentGameId={gameId} />
			<button type="button" onClick={onPlayAgain}>
				Play again
			</button>
			<Link to="/">Choose another crowd</Link>
		</dialog>
	);
}

export default LeaderboardModal;
