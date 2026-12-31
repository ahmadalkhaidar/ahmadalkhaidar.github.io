import { useContext } from 'react';
import profileImage from '../../images/profile-optimized.jpg';
import AboutMeContext from '../../context/AboutMeContext';

const AboutMeBio = () => {
	const { aboutMe } = useContext(AboutMeContext);
	return (
		<section className="about-intro" aria-labelledby="about-heading">
			<div className="page-head">
				<div>
					<p className="eyebrow">Profile</p>
					<h1 id="about-heading">About me</h1>
				</div>
				<p className="page-lede">A full-stack developer in Depok, working across web and mobile products from the first schema to final deployment.</p>
			</div>
			<div className="about-bio">
				<figure className="about-portrait">
					<img src={profileImage} alt="Ahmad Al Khaidar" width="720" height="960" decoding="async" />
					<figcaption className="mono-label">Fig. 02 — Ahmad Al Khaidar, Depok</figcaption>
				</figure>
				<div className="about-copy">
					<div className="prose">{aboutMe.map((bio) => <p key={bio.id}>{bio.bio}</p>)}</div>
					<dl className="about-facts">
						<div><dt>Roles held</dt><dd>Tech lead · Project manager · Senior web developer · Full-stack · Backend · Mobile</dd></div>
						<div><dt>Location</dt><dd>Depok, West Java, Indonesia</dd></div>
					</dl>
				</div>
			</div>
		</section>
	);
};

export default AboutMeBio;
