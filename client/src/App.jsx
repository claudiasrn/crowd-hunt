import { useState } from "react";
import ImagePicker from "./components/ImagePicker";
import GameBoard from "./components/GameBoard";

function App() {
	const [image, setImage] = useState(null);
	const [round, setRound] = useState(0);

	if (!image) {
		return <ImagePicker onSelect={setImage} />;
	}

	return (
		<GameBoard
			key={round}
			imageId={image.id}
			onPlayAgain={() => setRound((r) => r + 1)}
			onChangeImage={() => setImage(null)}
		/>
	);
}

export default App;