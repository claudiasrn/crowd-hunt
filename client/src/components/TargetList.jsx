import styles from "./TargetList.module.css";

function TargetList({ targets, foundIds }) {
	return (
		<ul className={styles.list} aria-label="People to find">
			{targets.map((t) => {
				const found = foundIds.has(t.id);
				return (
					<li key={t.id} className={found ? styles.found : styles.item}>
						<img src={t.thumbnail} alt={found ? `${t.name} (found)` : t.name} className={styles.thumb} />
					</li>
				);
			})}
		</ul>
	);
}

export default TargetList;
