import { Link } from "react-router";

function NotFound() {
	return (
		<section>
			<h1>Page not found</h1>
			<Link to="/">Back to the crowds</Link>
		</section>
	);
}

export default NotFound;
