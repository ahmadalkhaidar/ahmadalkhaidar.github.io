const ProjectInfo = ({ project }) => {
	const info = project.ProjectInfo;
	return (
		<div className="project-info">
			<aside className="project-facts" aria-label="Project information">
				<section>
					<h2>{info.ClientHeading}</h2>
					<dl>{info.CompanyInfo.map((item) => (
						<div key={item.id}>
							<dt>{item.title}</dt>
							<dd>{item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer">{item.details}</a> : item.details}</dd>
						</div>
					))}</dl>
				</section>
				{(info.ObjectivesHeading || info.ObjectivesDetails) && <section>
					{info.ObjectivesHeading && <h2>{info.ObjectivesHeading}</h2>}
					<p>{info.ObjectivesDetails}</p>
				</section>}
				{info.Technologies.map((technology, index) => <section key={index}>
					<h2>{technology.title}</h2>
					<p>{technology.techs.join(', ')}</p>
				</section>)}
				{!!info.SocialSharing.length && <section>
					{info.SocialSharingHeading && <h2>{info.SocialSharingHeading}</h2>}
					<div className="social-links">{info.SocialSharing.map((social) => (
						<a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="icon-button">{social.icon}</a>
					))}</div>
				</section>}
			</aside>
			<section className="project-description" aria-labelledby="project-description-heading">
				<h2 id="project-description-heading">{info.ProjectDetailsHeading}</h2>
				{info.ProjectDetails.map((details) => (
					<div key={details.id} className="prose" dangerouslySetInnerHTML={{ __html: details.details }} />
				))}
			</section>
		</div>
	);
};

export default ProjectInfo;
