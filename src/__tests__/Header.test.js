import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import AppHeader from '../components/shared/AppHeader';

beforeEach(() => {
	localStorage.clear();
	document.documentElement.classList.remove('dark');
});

const setup = () => {
	render(<MemoryRouter initialEntries={['/projects']}><AppHeader /></MemoryRouter>);
	return userEvent.setup();
};

test('marks the active route and closes the menu with Escape and navigation', async () => {
	const user = setup();
	expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
	await user.click(screen.getByRole('button', { name: 'Open menu' }));
	expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
	await user.keyboard('{Escape}');
	expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
	await user.click(screen.getByRole('button', { name: 'Open menu' }));
	await user.click(screen.getByRole('link', { name: 'About Me' }));
	expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
	expect(screen.getByRole('link', { name: 'About Me' })).toHaveAttribute('aria-current', 'page');
});

test('switches theme and remembers the selected preference', async () => {
	const user = setup();
	await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
	expect(document.documentElement).toHaveClass('dark');
	expect(localStorage.getItem('theme')).toBe('dark');
	await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
	expect(document.documentElement).not.toHaveClass('dark');
	expect(localStorage.getItem('theme')).toBe('light');
});
