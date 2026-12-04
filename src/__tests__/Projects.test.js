import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ProjectsProvider } from '../context/ProjectsContext';
import ProjectsGrid from '../components/projects/ProjectsGrid';

const setup = (standalone = true) => {
	render(<MemoryRouter><ProjectsProvider><ProjectsGrid standalone={standalone} /></ProjectsProvider></MemoryRouter>);
	return userEvent.setup();
};

const expectedOrder = [
	'Funnelspro', 'Career Center UC', 'Mentorkita', 'SPA Arkonin', 'SiMPUL',
	'INCAD UC', 'OpenCourseWare UC', 'MBKM CMS UPJ', 'E-OFFICE UPJ', 'SPA UPJ', 'Awarenessgg',
];

const visibleTitles = () => screen.getAllByRole('article').map((card) =>
	within(card).getByRole('heading').textContent
);

test.each([
	['Home', false],
	['Projects', true],
])('%s keeps the requested portfolio order before and after loading more', async (page, standalone) => {
	const user = setup(standalone);
	expect(visibleTitles()).toEqual(expectedOrder.slice(0, 6));
	expect(screen.getByRole('link', { name: /SPA Arkonin application preview/ })).toHaveAttribute('href', '/projects/11');
	await user.click(screen.getByRole('button', { name: 'More Projects' }));
	expect(visibleTitles()).toEqual(expectedOrder);
	expect(screen.getByRole('link', { name: /SPA UPJ application preview/ })).toHaveAttribute('href', '/projects/8');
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
	expect(screen.getByRole('status')).toHaveTextContent('11 projects found');
});

test('preserves the SPA project order when searching and filtering', async () => {
	const user = setup();
	await user.type(screen.getByRole('searchbox', { name: 'Search projects by title' }), 'SPA');
	await user.selectOptions(screen.getByRole('combobox', { name: 'Filter by category' }), 'Web Application');
	expect(visibleTitles()).toEqual(['SPA Arkonin', 'SPA UPJ']);
	expect(screen.getByRole('status')).toHaveTextContent('2 projects found');
	expect(screen.queryByRole('button', { name: 'More Projects' })).not.toBeInTheDocument();
});
