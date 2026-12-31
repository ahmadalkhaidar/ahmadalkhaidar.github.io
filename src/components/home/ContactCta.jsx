import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ContactCta = () => (
	<section className="contact-cta" aria-labelledby="cta-heading">
		<p className="section-kicker"><span className="mono-label">04</span><span className="mono-label">Next step</span></p>
		<div className="cta-grid">
			<h2 id="cta-heading">Have a system that needs building?</h2>
			<div className="cta-copy">
				<p>Tell me what you are working on — the workflow, the users, and where it currently hurts. Email is the quickest way to reach me.</p>
				<div className="cta-actions">
					<Link to="/contact" className="button button-primary">Start a conversation<FiArrowUpRight aria-hidden="true" /></Link>
					<a className="cta-email" href="mailto:workmail.khaidar@gmail.com">workmail.khaidar@gmail.com</a>
				</div>
			</div>
		</div>
	</section>
);

export default ContactCta;
