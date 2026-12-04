import { useContext } from 'react';
import profileImage from '../../images/profile-optimized.jpg';
import AboutMeContext from '../../context/AboutMeContext';

const AboutMeBio = () => {
	const { aboutMe } = useContext(AboutMeContext);
	return (
		<section aria-labelledby="about-heading">
			<div className="section-heading">
				<h1 id="about-heading">About Me</h1>
				<p>Here is a little bit about me</p>
			</div>
			<div className="about-bio">
				<img src={profileImage} alt="Ahmad Al Khaidar" width="720" height="720" decoding="async" />
				<div className="prose">{aboutMe.map((bio) => <p key={bio.id}>{bio.bio}</p>)}</div>
			</div>
		</section>
	);
};

export default AboutMeBio;
