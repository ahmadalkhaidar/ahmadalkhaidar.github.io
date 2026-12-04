import { useRef } from 'react';
import Lightbox, { createModule, MODULE_NO_SCROLL } from 'yet-another-react-lightbox';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';

// The installed viewer exposes presentation containers. Add dialog semantics
// around both the controller and thumbnails, with a shared keyboard boundary.
const ImageViewerDialog = ({ children, close }) => {
	const dialog = useRef(null);
	return (
		<div ref={dialog} className="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Project image viewer" onKeyDownCapture={(event) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				event.stopPropagation();
				close();
			}
			if (event.key === 'Tab') {
				const controls = Array.from(dialog.current.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]'))
					.filter((element) => element.getClientRects().length && !element.closest('[aria-hidden="true"]'));
				const first = controls[0];
				const last = controls[controls.length - 1];
				const active = document.activeElement;
				if (first && (!controls.includes(active) || (event.shiftKey ? active === first : active === last))) {
					event.preventDefault();
					(event.shiftKey ? last : first).focus();
				}
			}
		}}>{children}</div>
	);
};

const DialogPlugin = ({ addParent }) => {
	addParent(MODULE_NO_SCROLL, createModule('accessible-image-dialog', ImageViewerDialog));
};

const ProjectLightbox = ({ images, title, index, onClose }) => (
	<Lightbox
		plugins={[Thumbnails, DialogPlugin]}
		open
		controller={{ aria: true }}
		index={index}
		close={onClose}
		render={{ thumbnail: ({ slide }) => <img className="lightbox-thumbnail" src={slide.thumbnail || slide.src} alt={'View ' + slide.alt} loading="lazy" /> }}
		animation={{ fade: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 180, swipe: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 250 }}
		slides={images.map((image, position) => ({
			src: image.img,
			alt: image.title || title + ' — screenshot ' + (position + 1),
			thumbnail: image.thumbnail || image.img,
		}))}
	/>
);

export default ProjectLightbox;
