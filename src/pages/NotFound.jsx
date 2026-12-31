import { Link } from 'react-router-dom';
import PageMetadata from '../components/shared/PageMetadata';

const NotFound = () => (
	<div className="container not-found">
		<PageMetadata title="Page not found" />
		<p className="eyebrow">Error</p>
		<h1>404</h1>
		<p>This page does not exist. It may have moved, or the address is wrong.</p>
		<Link to="/" className="button button-secondary">Back to home</Link>
	</div>
);

export default NotFound;
