const stackGroups = [
	{ label: 'Languages', items: ['PHP', 'JavaScript', 'TypeScript', 'Go', 'Java', 'Python'] },
	{ label: 'Frameworks & runtime', items: ['Laravel', 'CodeIgniter', 'Next.js', 'React', 'Node.js'] },
	{ label: 'Interface & data', items: ['Tailwind CSS', 'Bootstrap', 'Vite', 'MySQL'] },
];

const StackLedger = () => (
	<section className="stack-ledger" aria-label="Working stack">
		<div className="stack-ledger-head">
			<span className="mono-label">Stack / In use</span>
			<span className="mono-label">Web · Backend · Data</span>
		</div>
		<dl className="stack-groups">
			{stackGroups.map(({ label, items }) => (
				<div key={label}>
					<dt>{label}</dt>
					<dd>{items.join(' · ')}</dd>
				</div>
			))}
		</dl>
	</section>
);

export default StackLedger;
