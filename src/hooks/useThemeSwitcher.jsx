import { useEffect, useState } from 'react';

const getInitialTheme = () => {
	try {
		const saved = localStorage.getItem('theme');
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		// Use the system preference when storage is unavailable.
	}
	return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const useThemeSwitcher = () => {
	const [theme, setTheme] = useState(getInitialTheme);
	useEffect(() => {
		document.documentElement.classList.toggle('dark', theme === 'dark');
		document.documentElement.style.colorScheme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Switching still works without persistent storage.
		}
	}, [theme]);
	return [theme, () => setTheme((current) => current === 'dark' ? 'light' : 'dark')];
};

export default useThemeSwitcher;
