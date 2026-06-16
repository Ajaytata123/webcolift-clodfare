import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'
import { SkipLink } from './components/SkipLink';
import CookieBanner from './components/CookieBanner';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cookies = lazy(() => import('./pages/Cookies'));
const CaseStudyCDS = lazy(() => import('./pages/CaseStudyCDS'));
const CaseStudyPanakeia = lazy(() => import('./pages/CaseStudyPanakeia'));
const CaseStudyRajanna = lazy(() => import('./pages/CaseStudyRajanna'));
const CaseStudyHomelyRent = lazy(() => import('./pages/CaseStudyHomelyRent'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-pulse text-gray-500">Loading...</div>
  </div>
);

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  return (
    <>
      <SkipLink />
      <ScrollToHash />
      <CookieBanner />
      <div id="main-content">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/case-study/cds-digital" element={<CaseStudyCDS />} />
            <Route path="/case-study/panakeia" element={<CaseStudyPanakeia />} />
            <Route path="/case-study/rajanna-agri" element={<CaseStudyRajanna />} />
            <Route path="/case-study/homelyrent" element={<CaseStudyHomelyRent />} />
            {/* fallback route */}
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Routes>
        </Suspense>
      </div>
    </>
  )
}
