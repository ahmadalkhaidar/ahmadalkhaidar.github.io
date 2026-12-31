const AboutClientSingle = ({ title, meta, image, index }) => (
	<figure className="credential-row">
		<span className="credential-index mono-label">{String(index).padStart(2, '0')}</span>
		<span className="credential-logo"><img src={image} alt="" width="160" height="96" loading="lazy" decoding="async" /></span>
		<span className="credential-copy">
			<figcaption>{title}</figcaption>
			{meta && <span className="credential-meta">{meta}</span>}
		</span>
	</figure>
);

export default AboutClientSingle;
