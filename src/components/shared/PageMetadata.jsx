import { useEffect } from 'react';

export const siteDescription = 'Ahmad Al Khaidar, S. Kom. — Full-Stack Developer with experience building web and mobile applications. Explore projects, technical skills, education, and contact details.';

const PageMetadata = ({ title, description = siteDescription }) => {
	useEffect(() => {
		const pageTitle = title ? title + ' | Ahmad Al Khaidar' : 'Ahmad Al Khaidar | Full-Stack Developer';
		document.title = pageTitle;
		['description', 'og:description', 'twitter:description'].forEach((name) => {
			document.querySelector('meta[' + (name.startsWith('og:') ? 'property' : 'name') + '="' + name + '"]')?.setAttribute('content', description);
		});
		['og:title', 'twitter:title'].forEach((name) => {
			document.querySelector('meta[' + (name.startsWith('og:') ? 'property' : 'name') + '="' + name + '"]')?.setAttribute('content', pageTitle);
		});
	}, [title, description]);
	return null;
};

export default PageMetadata;
