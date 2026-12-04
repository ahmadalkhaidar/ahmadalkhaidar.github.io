import { useEffect, useState } from 'react';
import { FiChevronUp } from 'react-icons/fi';

const BackToTop = () => {
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const updateVisibility = () => setVisible(window.scrollY > 400);
		updateVisibility();
		window.addEventListener('scroll', updateVisibility, { passive: true });
		return () => window.removeEventListener('scroll', updateVisibility);
	}, []);

	return visible ? (
		<button className="back-to-top icon-button" type="button" aria-label="Back to top" onClick={() => {
			window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
			document.getElementById('main-content').focus({ preventScroll: true });
		}}><FiChevronUp aria-hidden="true" /></button>
	) : null;
};

export default BackToTop;
