import { Link } from 'react-router-dom';

const ProjectRelatedProjects = ({ project }) => {
	const related = project.RelatedProject;
	if (!related.Projects.length) return null;
	return (
		<section className="related-projects" aria-labelledby="related-heading">
			<h2 id="related-heading">{related.title}</h2>
			<div className="related-grid">{related.Projects.map((item) => (
				<Link key={item.id} to={'/projects/' + item.id} className="related-card">
					<img src={item.img} alt={item.title + ' application preview'} width="780" height="480" loading="lazy" decoding="async" />
					<h3>{item.title}</h3>
				</Link>
			))}</div>
		</section>
	);
};

export default ProjectRelatedProjects;
