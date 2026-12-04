import { lazy, Suspense } from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import BackToTop from './components/BackToTop';
import ScrollToTop from './components/ScrollToTop';
import AppFooter from './components/shared/AppFooter';
import AppHeader from './components/shared/AppHeader';
import './css/App.css';

const About = lazy(() => import('./pages/AboutMe'));
const Contact = lazy(() => import('./pages/Contact'));
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectSingle = lazy(() => import('./pages/ProjectSingle'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
	return (
		<div className="app-shell">
			<Router>
				<a className="skip-link" href="#main-content" onClick={(event) => {
					event.preventDefault();
					document.getElementById('main-content').focus();
				}}>Skip to content</a>
				<ScrollToTop />
				<AppHeader />
				<main id="main-content" tabIndex={-1}>
					<Suspense fallback={<p className="page-loading" role="status">Loading page…</p>}>
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="projects" element={<Projects />} />
							<Route path="projects/:id" element={<ProjectSingle />} />
							<Route path="about" element={<About />} />
							<Route path="contact" element={<Contact />} />
							<Route path="*" element={<NotFound />} />
						</Routes>
					</Suspense>
				</main>
				<AppFooter />
			</Router>
			<BackToTop />
		</div>
	);
}

export default App;
