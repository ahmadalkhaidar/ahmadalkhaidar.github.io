import { useContext } from 'react';
import AboutMeContext from '../../context/AboutMeContext';
import AboutClientSingle from './AboutClientSingle';

const AboutEducations = () => {
	const { educationsData, educationsHeading, skillsData, skillsHeading } = useContext(AboutMeContext);
	const sections = [
		{ id: 'skills-heading', kicker: '02 / Capabilities', title: skillsHeading, description: 'Languages, frameworks, and runtimes I use across backend, web, and data work.', items: skillsData },
		{ id: 'education-heading', kicker: '03 / Background', title: educationsHeading, description: 'Schools, programs, and training that shaped my technical foundation.', items: educationsData },
	];
	return sections.map((section) => (
		<section className="credentials-section" key={section.id} aria-labelledby={section.id}>
			<div className="credentials-aside">
				<p className="section-kicker"><span className="mono-label">{section.kicker}</span></p>
				<h2 id={section.id}>{section.title}</h2>
				<p>{section.description}</p>
			</div>
			<ul className="credential-list">{section.items.map((item, index) => (
				<li key={item.id}><AboutClientSingle title={item.title} meta={item.meta} image={item.img} index={index + 1} /></li>
			))}</ul>
		</section>
	));
};

export default AboutEducations;
