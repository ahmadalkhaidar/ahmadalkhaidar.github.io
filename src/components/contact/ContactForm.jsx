import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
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
			<p className="section-kicker"><span className="mono-label">02 / Message</span></p>
			<h2 id="contact-form-heading">Send a message</h2>
			<p className="form-intro">Share a short description of the project or role. Nothing is stored on this site.</p>
			<div className="form-row">
				<FormInput inputLabel="Full Name" inputType="text" inputId="name" inputName="name" placeholderText="Your name" autoComplete="name" />
				<FormInput inputLabel="Email" inputType="email" inputId="email" inputName="email" placeholderText="you@example.com" autoComplete="email" />
			</div>
			<FormInput inputLabel="Subject" inputType="text" inputId="subject" inputName="subject" placeholderText="What is this about?" />
			<div className="form-field">
				<label htmlFor="message">Message</label>
				<textarea id="message" name="message" rows="6" placeholder="A little context, timeline, or the problem you want solved." required />
			</div>
			<button className="button button-primary" type="submit">Send message<FiSend aria-hidden="true" /></button>
			<p className="form-note">Opens your email app with the message ready to send.</p>
			<p role="status" className="form-status">{status}</p>
		</form>
	);
};

export default ContactForm;
