import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { getRelativeCoords } from "../utils/coords";
import { HIT_DIAMETER_PX, MARKER_DIAMETER_PX, keepInside } from "../utils/overlay";
import { startGame, submitGuess } from "../api";
import TargetBox from "./TargetBox";
import CharacterMenu from "./CharacterMenu";
import Marker from "./Marker";
import TargetList from "./TargetList";
import styles from "./GameBoard.module.css";
import Timer from "./Timer";
import ScoreModal from "./ScoreModal";
import { formatTime } from "../utils/formatTime";
import Leaderboard from "./Leaderboard";

const FEEDBACK_MS = 2000;

function GameBoard({ slug, onPlayAgain }) {
	const [game, setGame] = useState(null);
	const [error, setError] = useState(null);
	const [target, setTarget] = useState(null);
	const [markers, setMarkers] = useState([]);
	const [feedback, setFeedback] = useState(null);
	const [pending, setPending] = useState(false);
	const [savedName, setSavedName] = useState(null);
	const [startTime, setStartTime] = useState(null);
	const [finishedTime, setFinishedTime] = useState(null);
	const boardRef = useRef(null);
	const hasStarted = useRef(false);
	const feedbackTimeout = useRef(null);

	useEffect(() => {
		if (hasStarted.current) return;
		hasStarted.current = true;

		startGame(slug)
			.then((data) => {
				setGame(data);
				setStartTime(Date.now());
			})
			.catch((err) => setError(err.message));
	}, []);

	useEffect(() => {
		return () => clearTimeout(feedbackTimeout.current);
	}, []);

	useEffect(() => {
		if (!target) return;

		function handleDocumentClick(e) {
			if (!boardRef.current.contains(e.target)) {
				setTarget(null);
			}
		}

		function handleKeyDown(e) {
			if (e.key === "Escape") {
				setTarget(null);
			}
		}

		document.addEventListener("click", handleDocumentClick);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("click", handleDocumentClick);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [target]);

	function showFeedback(message) {
		clearTimeout(feedbackTimeout.current);
		setFeedback(message);
		feedbackTimeout.current = setTimeout(() => setFeedback(null), FEEDBACK_MS);
	}

	function handleImageClick(e) {
		if (pending || finishedTime !== null) return;

		if (target) {
			setTarget(null);
			return;
		}

		const rect = e.currentTarget.getBoundingClientRect();
		const coords = getRelativeCoords(e.clientX, e.clientY, rect);
		setTarget(coords);
	}

	async function handleSelect(characterId) {
		const { x, y } = target;
		setTarget(null);
		setPending(true);

		try {
			const result = await submitGuess(game.gameId, characterId, x, y);

			if (!result.correct) {
				showFeedback("Not there, keep looking!");
				return;
			}

			setMarkers((prev) => [...prev, { id: characterId, ...result.location }]);
			showFeedback("Found one!");

			if (result.finished) {
				setFinishedTime(result.timeMs);
			}
		} catch (err) {
			showFeedback(err.message);
		} finally {
			setPending(false);
		}
	}

	if (error) return <p>Couldn't start the game: {error}</p>;
	if (!game) return <p>Loading…</p>;

	const boxSize = HIT_DIAMETER_PX / game.image.width;
	const markerSize = MARKER_DIAMETER_PX / game.image.width;
	// Only the drawing is moved; the guess still uses the exact click (target)
	const box = target && keepInside(target.x, target.y, boxSize, game.image);
	const foundIds = new Set(markers.map((m) => m.id));
	const remainingTargets = game.targets.filter((t) => !foundIds.has(t.id));

	return (
		<>
			<Timer startTime={startTime} finalMs={finishedTime} />
			<TargetList targets={game.targets} foundIds={foundIds} />
			{feedback && <p role="status">{feedback}</p>}
			{savedName && (
				<>
					<p>
						Saved {savedName}'s time of {formatTime(finishedTime)}
					</p>
					<Leaderboard imageId={game.image.id} currentGameId={game.gameId} />
					<button type="button" onClick={onPlayAgain}>
						Play again
					</button>
					<Link to="/">Choose another crowd</Link>
				</>
			)}

			<div className={styles.board} ref={boardRef}>
				<div className={styles.frame}>
					<img
						className={styles.image}
						src={game.image.url}
						alt="A large crowd of spectators at a race"
						onClick={handleImageClick}
					/>
					{markers.map((m) => {
						const position = keepInside(m.x, m.y, markerSize, game.image);
						return (
							<Marker
								key={m.id}
								x={position.x}
								y={position.y}
								size={markerSize}
							/>
						);
					})}
					{box && <TargetBox x={box.x} y={box.y} size={boxSize} />}
				</div>
				{target && (
					<CharacterMenu
						x={box.x}
						y={box.y}
						boxSize={boxSize}
						targets={remainingTargets}
						onSelect={handleSelect}
					/>
				)}
			</div>

			{finishedTime !== null && !savedName && (
				<ScoreModal
					gameId={game.gameId}
					timeMs={finishedTime}
					onSubmitted={setSavedName}
				/>
			)}
		</>
	);
}

export default GameBoard;
