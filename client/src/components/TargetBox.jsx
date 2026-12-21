import styles from "./TargetBox.module.css";

function TargetBox({ x, y, size }) {
	return (
		<div
			data-testid="target-box"
			className={styles.box}
			style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${size * 100}%` }}
		/>
	);
}

export default TargetBox;
