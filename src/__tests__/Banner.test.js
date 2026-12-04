import { render, screen } from '@testing-library/react';
import AppBanner from '../components/shared/AppBanner';

test('shows the portfolio owner and the original CV download', () => {
	render(<AppBanner />);
	expect(screen.getByRole('heading', { level: 1, name: 'Hi, I am Ahmad Al Khaidar, S. Kom.' })).toBeInTheDocument();
	const download = screen.getByRole('link', { name: 'Download CV' });
	expect(download).toHaveAttribute('href', '/files/CV - AHMAD AL KHAIDAR.pdf');
	expect(download).toHaveAttribute('download', 'CV - AHMAD AL KHAIDAR.pdf');
});
