import { useState, useEffect } from "react";
import { getImages } from "../api";

function ImagePicker({ onSelect }) {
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
						<button type="button" onClick={() => onSelect(image)}>
							<img src={image.url} alt="" width="300" />
							{image.name}
						</button>
					</li>
				))}
			</ul>
		</section>
	);
}

export default ImagePicker;