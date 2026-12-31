import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';

const contacts = [
	{ label: 'Location', name: 'Depok, West Java, Indonesia', icon: FiMapPin },
	{ label: 'Email', name: 'workmail.khaidar@gmail.com', icon: FiMail, href: 'mailto:workmail.khaidar@gmail.com' },
	{ label: 'Phone', name: '+6289508918049', icon: FiPhone, href: 'tel:+6289508918049' },
];

const ContactDetails = () => (
	<section className="contact-details" aria-labelledby="contact-details-heading">
		<p className="section-kicker"><span className="mono-label">01 / Direct</span></p>
		<h2 id="contact-details-heading">Contact details</h2>
		<address><ul>{contacts.map(({ label, name, icon: Icon, href }) => (
			<li key={label}>
				<span className="contact-icon"><Icon aria-hidden="true" /></span>
				<div>
					<span className="contact-label mono-label">{label}</span>
					{href ? <a href={href}>{name}</a> : <span>{name}</span>}
				</div>
			</li>
		))}</ul></address>
		<p className="contact-note">Email is the quickest way to reach me. The form on the right prepares a message in your own mail app.</p>
	</section>
);

export default ContactDetails;
