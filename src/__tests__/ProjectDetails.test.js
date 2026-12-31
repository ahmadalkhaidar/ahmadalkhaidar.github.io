import { render, screen } from '@testing-library/react';
import ProjectHeader from '../components/projects/ProjectHeader';
import ProjectInfo from '../components/projects/ProjectInfo';
import { projectsData } from '../data/projects';

test('shows confirmed Arkonin details and the planned integration without inventing metadata', () => {
	const project = projectsData.find((item) => item.id === 11);
	render(<><ProjectHeader project={project} /><ProjectInfo project={project} /></>);

	expect(screen.getByRole('heading', { level: 1, name: 'SPA Arkonin' })).toBeInTheDocument();
	expect(screen.getByRole('link', { name: 'https://spa-arkonin.upjhub.com' })).toHaveAttribute('href', 'https://spa-arkonin.upjhub.com');
	expect(screen.getByText('HTML, CSS, JavaScript, PHP, MySQL, Bootstrap, Tailwind, Vite, Laravel 12, others.')).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: 'Planned Integration' })).toBeInTheDocument();
	expect(screen.getByText(/The planned integration will link project values with RKAT budgets and budget disbursement requests/)).toBeInTheDocument();
	expect(screen.queryByText('As')).not.toBeInTheDocument();
	expect(screen.queryByText('Published:')).not.toBeInTheDocument();
});

test('preserves the publication date for an existing project', () => {
	render(<ProjectHeader project={projectsData.find((item) => item.id === 8)} />);
	expect(screen.getByText('Published:')).toBeInTheDocument();
	expect(screen.getByText('March 05, 2023')).toBeInTheDocument();
});
