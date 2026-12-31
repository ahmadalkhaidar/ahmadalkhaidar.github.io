const approachItems = [
	{
		number: '01',
		title: 'Model the problem first',
		body: 'I start with requirements and data flow: user roles, approval steps, content structure, and the edge cases that break naive implementations.',
	},
	{
		number: '02',
		title: 'Build across the stack',
		body: 'Database schema, backend logic, integrations, and interface are treated as one system, so the pieces stay coherent instead of being stitched together at the end.',
	},
	{
		number: '03',
		title: 'Follow through to delivery',
		body: 'Testing, deployment, documentation, and maintenance are part of the job. I have also handled planning and coordination as a tech lead and project manager.',
	},
];

const ApproachSection = () => (
	<section className="approach-section" aria-labelledby="approach-heading">
		<div className="section-head">
			<div>
				<p className="section-kicker"><span className="mono-label">03</span><span className="mono-label">Working method</span></p>
				<h2 id="approach-heading">How I build</h2>
			</div>
			<p className="section-lede">The same habits show up across my projects — from marketing tools to university-wide systems.</p>
		</div>
		<ol className="approach-list">
			{approachItems.map((item) => (
				<li className="approach-item" key={item.number}>
					<span className="approach-number mono-label">{item.number}</span>
					<h3>{item.title}</h3>
					<p>{item.body}</p>
				</li>
			))}
		</ol>
	</section>
);

export default ApproachSection;
