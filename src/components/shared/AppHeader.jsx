import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import useThemeSwitcher from '../../hooks/useThemeSwitcher';
import logoLight from '../../images/logo_transparent.png';
import logoDark from '../../images/logo_transparent_dark.png';

const navigation = [
	{ to: '/', label: 'Home' },
	{ to: '/projects', label: 'Projects' },
	{ to: '/about', label: 'About Me' },
	{ to: '/contact', label: 'Contact' },
];

const AppHeader = () => {
	const [showMenu, setShowMenu] = useState(false);
	const [theme, toggleTheme] = useThemeSwitcher();
	const { pathname } = useLocation();
	const menuButton = useRef(null);
	useEffect(() => setShowMenu(false), [pathname]);

	return (
		<header className="site-header">
			<nav className="container header-inner" aria-label="Main navigation" onKeyDown={(event) => {
				if (event.key === 'Escape' && showMenu) {
					setShowMenu(false);
					menuButton.current.focus();
				}
			}}>
				<Link to="/" className="brand" aria-label="Ahmad Al Khaidar — Home">
					<img src={theme === 'dark' ? logoDark : logoLight} alt="Ahmad Al Khaidar" width="80" height="48" />
				</Link>
				<div id="navigation-links" className={showMenu ? 'nav-links is-open' : 'nav-links'}>
					{navigation.map(({ to, label }) => (
						<NavLink key={to} to={to} end={to === '/'} onClick={() => setShowMenu(false)}>{label}</NavLink>
					))}
				</div>
				<div className="header-actions">
					<button className="icon-button" type="button" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}>
						{theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
					</button>
					<button ref={menuButton} className="icon-button menu-toggle" type="button" onClick={() => setShowMenu((open) => !open)} aria-label={showMenu ? 'Close menu' : 'Open menu'} aria-expanded={showMenu} aria-controls="navigation-links">
						{showMenu ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
					</button>
				</div>
			</nav>
		</header>
	);
};

export default AppHeader;
