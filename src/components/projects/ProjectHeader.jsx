import { FiClock, FiTag } from 'react-icons/fi';

const ProjectHeader = ({ project }) => (
	<header className="project-heading">
		<p className="eyebrow">{project.category}</p>
		<h1>{project.title}</h1>
		{(project.ProjectHeader.publishDate || project.ProjectHeader.tags) && (
			<div className="project-meta">
				{project.ProjectHeader.publishDate && (
					<span><FiClock aria-hidden="true" /><span className="sr-only">Published: </span>{project.ProjectHeader.publishDate}</span>
				)}
				{project.ProjectHeader.tags && <span><FiTag aria-hidden="true" />{project.ProjectHeader.tags}</span>}
			</div>
		)}
	</header>
);

export default ProjectHeader;
