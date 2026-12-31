import AppBanner from '../components/shared/AppBanner';
import PageMetadata from '../components/shared/PageMetadata';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import StackLedger from '../components/shared/StackLedger';
import ApproachSection from '../components/home/ApproachSection';
import ContactCta from '../components/home/ContactCta';
import { ProjectsProvider } from '../context/ProjectsContext';

const Home = () => (
	<div className="container">
		<PageMetadata />
		<AppBanner />
		<StackLedger />
		<ProjectsProvider><ProjectsGrid /></ProjectsProvider>
		<ApproachSection />
		<ContactCta />
	</div>
);

export default Home;
