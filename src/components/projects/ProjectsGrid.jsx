import { useContext } from 'react';
import { FiSearch } from 'react-icons/fi';
import ProjectSingle from './ProjectSingle';
import { ProjectsContext } from '../../context/ProjectsContext';
import ProjectsFilter from './ProjectsFilter';

const ProjectsGrid = ({ standalone = false }) => {
	const { projects, searchProject, setSearchProject, selectProject, setSelectProject, loadMoreProjects, hasMoreProjects, resultCount } = useContext(ProjectsContext);
	const Heading = standalone ? 'h1' : 'h2';

	return (
		<section className="projects-section" aria-labelledby="projects-heading">
			<div className="section-heading">
				<Heading id="projects-heading">Projects Portfolio</Heading>
				<p>Search projects by title or filter by category</p>
			</div>
			<div className="project-toolbar">
				<div className="search-field">
					<label className="sr-only" htmlFor="project-search">Search projects by title</label>
					<FiSearch aria-hidden="true" />
					<input id="project-search" type="search" placeholder="Search Projects" value={searchProject} onChange={(event) => setSearchProject(event.target.value)} />
				</div>
				<ProjectsFilter value={selectProject} setSelectProject={setSelectProject} />
			</div>
			<p className="result-count" role="status">{resultCount} {resultCount === 1 ? 'project' : 'projects'} found</p>
			<div className="project-grid">
				{projects.map((project) => <ProjectSingle key={project.id} {...project} image={project.img} headingLevel={standalone ? 2 : 3} />)}
			</div>
			{!projects.length && <p className="empty-state">No projects match your search. Try another title or category.</p>}
			{hasMoreProjects && <div className="load-more"><button className="button button-secondary" type="button" onClick={loadMoreProjects}>More Projects</button></div>}
		</section>
	);
};

export default ProjectsGrid;
