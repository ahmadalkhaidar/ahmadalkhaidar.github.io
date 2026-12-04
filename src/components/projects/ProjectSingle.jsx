import { Link } from 'react-router-dom';

const ProjectSingle = ({ title, category, image, id, headingLevel = 3 }) => {
	const Heading = 'h' + headingLevel;
	return (
		<article className="project-card">
			<Link to={'/projects/' + id}>
				<div className="project-card-image">
					<img src={image} alt={title + ' application preview'} width="780" height="480" loading="lazy" decoding="async" />
				</div>
				<div className="project-card-copy">
					<p className="project-category">{category}</p>
					<Heading>{title}</Heading>
				</div>
			</Link>
		</article>
	);
};

export default ProjectSingle;
