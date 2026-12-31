import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ProjectGallery from '../components/projects/ProjectGallery';
import ProjectHeader from '../components/projects/ProjectHeader';
import ProjectInfo from '../components/projects/ProjectInfo';
import ProjectRelatedProjects from '../components/projects/ProjectRelatedProjects';
import PageMetadata from '../components/shared/PageMetadata';
import { projectsData } from '../data/projects';
import NotFound from './NotFound';

const ProjectSingle = () => {
	const { id } = useParams();
	const project = projectsData.find((item) => String(item.id) === id);
	if (!project) return <NotFound />;
	return (
		<article className="container page-section project-detail">
			<PageMetadata title={project.title} description={project.ProjectInfo.ObjectivesDetails} />
			<Link to="/projects" className="back-link"><FiArrowLeft aria-hidden="true" />All projects</Link>
			<ProjectHeader project={project} />
			<ProjectGallery key={project.id} project={project} />
			<ProjectInfo project={project} />
			<ProjectRelatedProjects project={project} />
		</article>
	);
};

export default ProjectSingle;
