import { useContext } from 'react';
import AboutMeContext from '../../context/AboutMeContext';
import AboutClientSingle from './AboutClientSingle';

const AboutEducations = () => {
	const { educationsData, educationsHeading, skillsData, skillsHeading } = useContext(AboutMeContext);
	const sections = [
		{ id: 'skills-heading', title: skillsHeading, description: 'Here are some of the technical skills that I have mastered, including programming languages, frameworks, and tools.', items: skillsData },
		{ id: 'education-heading', title: educationsHeading, description: 'I have studied and am currently studying at the following programs and universities', items: educationsData },
	];
	return sections.map((section) => (
		<section className="credentials-section" key={section.id} aria-labelledby={section.id}>
			<div className="section-heading">
				<h2 id={section.id}>{section.title}</h2>
				<p>{section.description}</p>
			</div>
			<ul className="credentials-grid">{section.items.map((item) => <li key={item.id}><AboutClientSingle title={item.title} image={item.img} /></li>)}</ul>
		</section>
	));
};

export default AboutEducations;
