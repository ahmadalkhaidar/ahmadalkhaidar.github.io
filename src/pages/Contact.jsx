import ContactDetails from '../components/contact/ContactDetails';
import ContactForm from '../components/contact/ContactForm';
import PageMetadata from '../components/shared/PageMetadata';

const Contact = () => (
	<div className="container page-section">
		<PageMetadata title="Contact" />
		<div className="page-head">
			<div>
				<p className="eyebrow">Contact</p>
				<h1>Tell me what you are building.</h1>
			</div>
			<p className="page-lede">Have a project, a role, or a system that needs fixing? Send a note with a little context and I will get back to you.</p>
		</div>
		<div className="contact-layout">
			<ContactDetails />
			<ContactForm />
		</div>
	</div>
);

export default Contact;
