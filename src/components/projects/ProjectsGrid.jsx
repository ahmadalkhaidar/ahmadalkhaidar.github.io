import { useContext } from 'react';
import { FiSearch } from 'react-icons/fi';
import ProjectSingle from './ProjectSingle';
import { ProjectsContext } from '../../context/ProjectsContext';
import ProjectsFilter from './ProjectsFilter';

const ProjectsGrid = ({ standalone = false }) => {
	const { projects, searchProject, setSearchProject, selectProject, setSelectProject, loadMoreProjects, hasMoreProjects, resultCount } = useContext(ProjectsContext);
	const Heading = standalone ? 'h1' : 'h2';

	return (
		<section className="projects-section" id="projects" aria-labelledby="projects-heading">
			<div className="section-head">
				<div>
					<p className="section-kicker">
						<span className="mono-label">{standalone ? '01' : '02'}</span>
						<span className="mono-label">{standalone ? 'Project index' : 'Portfolio'}</span>
					</p>
					<Heading id="projects-heading">{standalone ? 'Projects' : 'Selected work'}</Heading>
				</div>
				<p className="section-lede">Platforms, internal tools, and content systems I have designed, built, and maintained end to end.</p>
			</div>
			<div className="project-toolbar">
				<div className="search-field">
					<label className="sr-only" htmlFor="project-search">Search projects by title</label>
					<FiSearch aria-hidden="true" />
					<input id="project-search" type="search" placeholder="Search by title…" value={searchProject} onChange={(event) => setSearchProject(event.target.value)} />
				</div>
				<ProjectsFilter value={selectProject} setSelectProject={setSelectProject} />
			</div>
			<p className="result-count" role="status">{resultCount} {resultCount === 1 ? 'project' : 'projects'} found</p>
			<div className="project-grid">
				{projects.map((project, index) => <ProjectSingle key={project.id} {...project} index={index + 1} image={project.img} headingLevel={standalone ? 2 : 3} />)}
			</div>
			{!projects.length && <p className="empty-state">No projects match your search. Try another title or category.</p>}
			{hasMoreProjects && <div className="load-more"><button className="button button-secondary" type="button" onClick={loadMoreProjects}>More Projects</button></div>}
		</section>
	);
};

export default ProjectsGrid;
