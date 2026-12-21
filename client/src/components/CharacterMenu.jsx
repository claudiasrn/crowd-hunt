import { useState, useLayoutEffect, useRef } from "react";
import { placeMenu } from "../utils/overlay";
import styles from "./CharacterMenu.module.css";

const GAP_PX = 8;

function CharacterMenu({ x, y, boxSize = 0, targets, onSelect }) {
	const menuRef = useRef(null);
	const [position, setPosition] = useState(null);
	const [horizontal, setHorizontal] = useState(false);

	useLayoutEffect(() => {
		function update() {
			const menuEl = menuRef.current;
			const boardEl = menuEl?.offsetParent;
			if (!boardEl) return;

			const board = { width: boardEl.clientWidth, height: boardEl.clientHeight };
			const menu = { width: menuEl.offsetWidth, height: menuEl.offsetHeight };

			// A vertical list taller than the image switches to a row
			if (!horizontal && menu.height > board.height) {
				setHorizontal(true);
				return;
			}

			const offset = (boxSize * board.width) / 2 + GAP_PX;
			setPosition(placeMenu({ x, y, board, menu, offset }));
		}

		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, [x, y, boxSize, horizontal, targets.length]);

	return (
		<ul
			ref={menuRef}
			className={`${styles.menu} ${horizontal ? styles.horizontal : ""}`}
			// useLayoutEffect measures and places the menu before the browser paints,
			// so this fallback (the click point) is only used where nothing can be measured
			style={position ?? { left: `${x * 100}%`, top: `${y * 100}%` }}
		>
			{targets.map((t) => (
				<li key={t.id}>
					<button
						type="button"
						className={styles.option}
						onClick={() => onSelect(t.id)}
					>
						<img src={t.thumbnail} alt={t.name} className={styles.thumb} />
					</button>
				</li>
			))}
		</ul>
	);
}

export default CharacterMenu;
