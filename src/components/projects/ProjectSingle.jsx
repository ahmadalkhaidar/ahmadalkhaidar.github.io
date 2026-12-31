import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

const ProjectSingle = ({ title, category, image, id, index, ProjectInfo, headingLevel = 3 }) => {
	const Heading = 'h' + headingLevel;
	const techs = ProjectInfo?.Technologies
		? ProjectInfo.Technologies.flatMap((group) => group.techs).filter((tech) => tech && tech !== 'others.')
		: [];

	return (
		<article className="project-card">
			<Link to={'/projects/' + id}>
				<div className="project-card-image">
					<img src={image} alt={title + ' application preview'} width="780" height="480" loading="lazy" decoding="async" />
				</div>
				<div className="project-card-copy">
					<p className="project-kicker">
						{index ? <span className="project-number">{String(index).padStart(2, '0')}</span> : null}
						<span className="project-category">{category}</span>
					</p>
					<div className="project-card-title">
						<Heading>{title}</Heading>
						<FiArrowUpRight className="project-arrow" aria-hidden="true" />
					</div>
					{techs.length > 0 && <p className="project-stack">{techs.join(' · ')}</p>}
				</div>
			</Link>
		</article>
	);
};

export default ProjectSingle;
