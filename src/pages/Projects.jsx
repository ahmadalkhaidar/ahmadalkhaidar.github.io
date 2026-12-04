import ProjectsGrid from '../components/projects/ProjectsGrid';
import { ProjectsProvider } from '../context/ProjectsContext';
import PageMetadata from '../components/shared/PageMetadata';

const Projects = () => {
	return (
		<ProjectsProvider>
			<div className="container page-section">
				<PageMetadata title="Projects" />
				<ProjectsGrid standalone />
			</div>
		</ProjectsProvider>
	);
};

export default Projects;
