import { FiGithub, FiLinkedin, FiFacebook, FiInstagram } from 'react-icons/fi';
import AppFooterCopyright from './AppFooterCopyright';

const socialLinks = [
	{ name: 'GitHub', icon: FiGithub, url: 'https://github.com/ahmadalkhaidar' },
	{ name: 'Facebook', icon: FiFacebook, url: 'https://www.facebook.com/ahmadalkhaidar/' },
	{ name: 'LinkedIn', icon: FiLinkedin, url: 'https://www.linkedin.com/in/ahmadalkhaidar/' },
	{ name: 'Instagram', icon: FiInstagram, url: 'https://www.instagram.com/ahmadalkhaidar2/' },
];

const AppFooter = () => (
	<footer className="site-footer">
		<div className="container footer-inner">
			<div className="footer-connect">
				<p>Let's connect</p>
				<ul className="social-links">{socialLinks.map(({ name, icon: Icon, url }) => (
					<li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label={name}><Icon aria-hidden="true" /></a></li>
				))}</ul>
			</div>
			<AppFooterCopyright />
		</div>
	</footer>
);

export default AppFooter;
