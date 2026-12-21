import styles from "./Marker.module.css";

function Marker({ x, y, size }) {
	return (
		<div
			data-testid="marker"
			className={styles.marker}
			style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${size * 100}%` }}
		/>
	);
}

export default Marker;
