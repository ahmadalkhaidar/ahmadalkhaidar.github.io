import { useState } from 'react';
import FormInput from '../reusable/FormInput';

const ContactForm = () => {
	const [status, setStatus] = useState('');
	return (
		<form className="contact-form" aria-labelledby="contact-form-heading" onSubmit={(event) => {
			event.preventDefault();
			const fields = new FormData(event.currentTarget);
			const body = 'Name: ' + fields.get('name') + '\nEmail: ' + fields.get('email') + '\n\n' + fields.get('message');
			window.location.href = 'mailto:workmail.khaidar@gmail.com?subject=' + encodeURIComponent(fields.get('subject')) + '&body=' + encodeURIComponent(body);
			setStatus('Your email app will open with this message. Complete sending there, or email workmail.khaidar@gmail.com directly.');
		}}>
			<h2 id="contact-form-heading">Contact Form</h2>
			<FormInput inputLabel="Full Name" inputType="text" inputId="name" inputName="name" placeholderText="Your Name" autoComplete="name" />
			<FormInput inputLabel="Email" inputType="email" inputId="email" inputName="email" placeholderText="Your email" autoComplete="email" />
			<FormInput inputLabel="Subject" inputType="text" inputId="subject" inputName="subject" placeholderText="Subject" />
			<div className="form-field">
				<label htmlFor="message">Message</label>
				<textarea id="message" name="message" rows="6" required />
			</div>
			<button className="button button-primary" type="submit">Send Message</button>
			<p className="form-note">Opens your email app to send the message.</p>
			<p role="status" className="form-status">{status}</p>
		</form>
	);
};

export default ContactForm;
