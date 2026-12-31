import { FiArrowDown, FiDownload } from 'react-icons/fi';
import profile from '../../images/profile-optimized.jpg';

const AppBanner = () => (
	<section className="hero" aria-labelledby="intro-heading">
		<div className="hero-grid">
			<div className="hero-copy">
				<p className="eyebrow">Full-Stack Developer</p>
				<h1 id="intro-heading">Ahmad Al Khaidar, S. Kom.</h1>
				<p className="hero-lead">I build web and mobile systems end to end — from database schemas and APIs to interfaces, testing, and deployment.</p>
				<p className="hero-description">I have worked as a tech lead, project manager, senior web developer, full-stack developer, backend developer, and mobile developer. I learn quickly, communicate clearly, and work comfortably alone or within a team.</p>
				<div className="hero-actions">
					<a className="button button-primary" download="CV - AHMAD AL KHAIDAR.pdf" href="/files/CV - AHMAD AL KHAIDAR.pdf"><FiDownload aria-hidden="true" />Download CV</a>
					<a className="button button-secondary" href="#/projects">Selected work<FiArrowDown aria-hidden="true" /></a>
				</div>
				<dl className="hero-facts">
					<div><dt>Roles</dt><dd>Tech lead / PM · Full-stack · Backend · Mobile</dd></div>
					<div><dt>Based in</dt><dd>Depok, West Java, Indonesia</dd></div>
					<div><dt>Focus</dt><dd>Web platforms, internal tools, content systems</dd></div>
				</dl>
			</div>
			<figure className="hero-portrait">
				<div className="hero-portrait-top">
					<span className="mono-label">Fig. 01 — Portrait</span>
					<span className="mono-label">No. 01</span>
				</div>
				<div className="hero-portrait-frame">
					<img src={profile} alt="Ahmad Al Khaidar" width="720" height="960" fetchpriority="high" />
				</div>
				<figcaption className="hero-portrait-caption">
					<span>Ahmad Al Khaidar</span>
					<span className="mono-label">Depok, West Java</span>
				</figcaption>
			</figure>
		</div>
	</section>
);

export default AppBanner;
