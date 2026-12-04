import { FiDownload } from 'react-icons/fi';
import profile from '../../images/profile-optimized.jpg';

const AppBanner = () => (
	<section className="hero" aria-labelledby="intro-heading">
		<div className="hero-copy">
			<p className="eyebrow">A Full-Stack Developer</p>
			<h1 id="intro-heading">Hi, I am Ahmad Al Khaidar, S. Kom.</h1>
			<p className="hero-description">I am a Full-Stack Developer who is interested in IT Development. I have experience in building web applications and mobile applications using modern technologies. In my career, I have been a tech leader / project manager, senior web developer, fullstack web developer, backend developer, and mobile developer. I am a fast learner and always eager to learn new things. I can work alone or as a team and have good communication skills. I am also a self-motivated person and always try to improve my skills.</p>
			<a className="button button-primary" download="CV - AHMAD AL KHAIDAR.pdf" href="/files/CV - AHMAD AL KHAIDAR.pdf"><FiDownload aria-hidden="true" />Download CV</a>
		</div>
		<div className="hero-portrait"><img src={profile} alt="Ahmad Al Khaidar" width="720" height="720" fetchpriority="high" /></div>
	</section>
);

export default AppBanner;
