import { Routes, Route } from "react-router";
import ImagePicker from "./components/ImagePicker";
import PlayPage from "./components/PlayPage";
import NotFound from "./components/NotFound";

function App() {
	return (
		<Routes>
			<Route path="/" element={<ImagePicker />} />
			<Route path="/play/:slug" element={<PlayPage />} />
			<Route path="*" element={<NotFound />} />
		</Routes>
	);
}

export default App;
