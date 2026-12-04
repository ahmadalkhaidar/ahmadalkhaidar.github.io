import AboutMeBio from '../components/about/AboutMeBio';
import AboutEducations from '../components/about/AboutEducations';
import PageMetadata from '../components/shared/PageMetadata';
import { AboutMeProvider } from '../context/AboutMeContext';

const About = () => (
	<AboutMeProvider>
		<div className="container page-section">
			<PageMetadata title="About Me" />
			<AboutMeBio />
			<AboutEducations />
		</div>
	</AboutMeProvider>
);

export default About;
