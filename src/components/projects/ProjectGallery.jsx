import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const ProjectLightbox = lazy(() => import('./ProjectLightbox'));

const ProjectGallery = ({ project }) => {
	const [currentIndex, setCurrentIndex] = useState(-1);
	const trigger = useRef(null);
	useEffect(() => {
		if (currentIndex < 0) trigger.current?.focus({ preventScroll: true });
	}, [currentIndex]);
	const images = project.ProjectImages;
	const imageButton = (image, index) => (
		<button className="gallery-image" type="button" onClick={(event) => {
			trigger.current = event.currentTarget;
			setCurrentIndex(index);
		}} aria-label={'Enlarge ' + project.title + ' screenshot ' + (index + 1)}>
			<img src={image.img} alt={image.title || project.title + ' — screenshot ' + (index + 1)} width="780" height="480" loading="lazy" decoding="async" />
			<span>View image</span>
		</button>
	);
	return (
		<section className="project-gallery" aria-label={project.title + ' screenshots'}>
			{images.length > 3 ? (
				<Swiper modules={[Navigation, Keyboard, A11y]} navigation keyboard={{ enabled: currentIndex < 0, onlyInViewport: true }} speed={window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 250} spaceBetween={20} slidesPerView={1} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
					{images.map((image, index) => <SwiperSlide key={image.id}>{imageButton(image, index)}</SwiperSlide>)}
				</Swiper>
			) : <div className="gallery-grid">{images.map((image, index) => <div key={image.id}>{imageButton(image, index)}</div>)}</div>}
			{currentIndex >= 0 && <Suspense fallback={<p role="status">Loading image viewer…</p>}>
				<ProjectLightbox images={images} title={project.title} index={currentIndex} onClose={() => setCurrentIndex(-1)} />
			</Suspense>}
		</section>
	);
};

export default ProjectGallery;
