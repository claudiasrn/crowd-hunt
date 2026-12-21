import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getImages } from "../api";
import { formatTime } from "../utils/formatTime";

function ImagePicker() {
	const [images, setImages] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		getImages()
			.then((data) => setImages(data.images))
			.catch((err) => setError(err.message));
	}, []);

	if (error) return <p>Couldn't load the images: {error}</p>;
	if (!images) return <p>Loading…</p>;

	return (
		<section aria-labelledby="picker-title">
			<h1 id="picker-title">Pick a crowd</h1>
			<ul>
				{images.map((image) => (
					<li key={image.id}>
						<Link to={`/play/${image.slug}`}>
							<img src={image.url} alt="" width="300" />
							{image.name}
						</Link>
						<p>
							{image.bestScore
								? `Best: ${image.bestScore.playerName}, ${formatTime(image.bestScore.timeMs)}`
								: "No scores yet"}
						</p>
					</li>
				))}
			</ul>
		</section>
	);
}

export default ImagePicker;