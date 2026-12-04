import { createContext, useState } from 'react';
import { projectsData } from '../data/projects';

export const ProjectsContext = createContext();

export const ProjectsProvider = ({ children }) => {
	const [visibleCount, setVisibleCount] = useState(6);
	const [searchProject, setSearch] = useState('');
	const [selectProject, setCategory] = useState('');
	const filtered = projectsData.filter((project) =>
		project.title.toLowerCase().includes(searchProject.trim().toLowerCase()) &&
		(!selectProject || project.category === selectProject)
	);
	const setSearchProject = (value) => { setSearch(value); setVisibleCount(6); };
	const setSelectProject = (value) => { setCategory(value); setVisibleCount(6); };

	return (
		<ProjectsContext.Provider value={{
			projects: filtered.slice(0, visibleCount),
			searchProject, setSearchProject, selectProject, setSelectProject,
			loadMoreProjects: () => setVisibleCount((count) => count + 6),
			hasMoreProjects: visibleCount < filtered.length,
			resultCount: filtered.length,
		}}>{children}</ProjectsContext.Provider>
	);
};
