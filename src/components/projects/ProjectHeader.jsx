import { FiClock, FiTag } from 'react-icons/fi';

const ProjectHeader = ({ project }) => (
	<header className="project-heading">
		<p className="eyebrow">{project.category}</p>
		<h1>{project.title}</h1>
		<div className="project-meta">
			<span><FiClock aria-hidden="true" />{project.ProjectHeader.publishDate}</span>
			<span><FiTag aria-hidden="true" />{project.ProjectHeader.tags}</span>
		</div>
	</header>
);

export default ProjectHeader;
