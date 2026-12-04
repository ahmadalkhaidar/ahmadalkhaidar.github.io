import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ProjectsProvider } from '../context/ProjectsContext';
import ProjectsGrid from '../components/projects/ProjectsGrid';

const setup = () => {
	render(<MemoryRouter><ProjectsProvider><ProjectsGrid standalone /></ProjectsProvider></MemoryRouter>);
	return userEvent.setup();
};

test('loads the remaining original projects', async () => {
	const user = setup();
	expect(screen.getAllByRole('article')).toHaveLength(6);
	await user.click(screen.getByRole('button', { name: 'More Projects' }));
	expect(screen.getAllByRole('article')).toHaveLength(10);
	expect(screen.queryByRole('button', { name: 'More Projects' })).not.toBeInTheDocument();
});

test('combines search and category, then resets pagination when filters change', async () => {
	const user = setup();
	const search = screen.getByRole('searchbox', { name: 'Search projects by title' });
	const category = screen.getByRole('combobox', { name: 'Filter by category' });
	await user.type(search, 'Mentorkita');
	expect(screen.getAllByRole('article')).toHaveLength(1);
	await user.selectOptions(category, 'Mobile Application');
	expect(screen.queryByRole('article')).not.toBeInTheDocument();
	expect(screen.getByText(/No projects match/)).toBeInTheDocument();
	await user.selectOptions(category, 'Web Application');
	expect(screen.getByRole('heading', { name: 'Mentorkita' })).toBeInTheDocument();
	await user.clear(search);
	expect(screen.getAllByRole('article')).toHaveLength(6);
	expect(screen.getByRole('status')).toHaveTextContent('10 projects found');
});
