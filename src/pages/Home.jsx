import AppBanner from '../components/shared/AppBanner';
import PageMetadata from '../components/shared/PageMetadata';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import { ProjectsProvider } from '../context/ProjectsContext';

const Home = () => (
	<div className="container">
		<PageMetadata />
		<AppBanner />
		<ProjectsProvider><ProjectsGrid /></ProjectsProvider>
	</div>
);

export default Home;
