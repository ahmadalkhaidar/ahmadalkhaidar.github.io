import ContactDetails from '../components/contact/ContactDetails';
import ContactForm from '../components/contact/ContactForm';
import PageMetadata from '../components/shared/PageMetadata';

const Contact = () => (
	<div className="container page-section">
		<PageMetadata title="Contact" />
		<div className="section-heading"><h1>Contact</h1></div>
		<div className="contact-layout">
			<ContactDetails />
			<ContactForm />
		</div>
	</div>
);

export default Contact;
