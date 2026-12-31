import { FiGithub, FiLinkedin, FiFacebook, FiInstagram } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import AppFooterCopyright from './AppFooterCopyright';

const socialLinks = [
	{ name: 'GitHub', icon: FiGithub, url: 'https://github.com/ahmadalkhaidar' },
	{ name: 'Facebook', icon: FiFacebook, url: 'https://www.facebook.com/ahmadalkhaidar/' },
	{ name: 'LinkedIn', icon: FiLinkedin, url: 'https://www.linkedin.com/in/ahmadalkhaidar/' },
	{ name: 'Instagram', icon: FiInstagram, url: 'https://www.instagram.com/ahmadalkhaidar2/' },
];

const footerLinks = [
	{ to: '/projects', label: 'Projects' },
	{ to: '/about', label: 'About Me' },
	{ to: '/contact', label: 'Contact' },
];

const AppFooter = () => (
	<footer className="site-footer">
		<div className="container footer-top">
			<div className="footer-brand">
				<Link to="/" className="brand" aria-label="Ahmad Al Khaidar — Home">
					<Logo />
				</Link>
				<p className="footer-statement">Full-stack developer building web and mobile systems from Depok, West Java.</p>
			</div>
			<nav className="footer-nav" aria-label="Footer navigation">
				<p className="mono-label">Sitemap</p>
				<ul>{footerLinks.map(({ to, label }) => (
					<li key={to}><Link to={to}>{label}</Link></li>
				))}</ul>
			</nav>
			<div className="footer-connect">
				<p className="mono-label">Elsewhere</p>
				<ul className="social-links">{socialLinks.map(({ name, icon: Icon, url }) => (
					<li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label={name}><Icon aria-hidden="true" /></a></li>
				))}</ul>
			</div>
		</div>
		<div className="container footer-bottom">
			<AppFooterCopyright />
		</div>
	</footer>
);

export default AppFooter;
