import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';

const contacts = [
	{ name: 'Depok, West Java, Indonesia', icon: FiMapPin },
	{ name: 'workmail.khaidar@gmail.com', icon: FiMail, href: 'mailto:workmail.khaidar@gmail.com' },
	{ name: '+6289508918049', icon: FiPhone, href: 'tel:+6289508918049' },
];

const ContactDetails = () => (
	<section className="contact-details" aria-labelledby="contact-details-heading">
		<h2 id="contact-details-heading">Contact details</h2>
		<address><ul>{contacts.map(({ name, icon: Icon, href }) => (
			<li key={name}><Icon aria-hidden="true" />{href ? <a href={href}>{name}</a> : <span>{name}</span>}</li>
		))}</ul></address>
	</section>
);

export default ContactDetails;
