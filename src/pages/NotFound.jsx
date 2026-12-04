import { Link } from 'react-router-dom';
import PageMetadata from '../components/shared/PageMetadata';

const NotFound = () => (
	<div className="container not-found">
		<PageMetadata title="Page not found" />
		<h1>404</h1>
		<p>Page not found. Go back to <Link to="/">Home</Link></p>
	</div>
);

export default NotFound;
