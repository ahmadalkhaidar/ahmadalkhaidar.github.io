const AboutClientSingle = ({ title, image }) => (
	<figure className="credential-card">
		<img src={image} alt="" width="160" height="96" loading="lazy" decoding="async" />
		<figcaption>{title}</figcaption>
	</figure>
);

export default AboutClientSingle;
