import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navigation from '../sections/Navigation';
import Hero from '../sections/Hero';
import TrustBanner from '../sections/TrustBanner';
import DeferredMount from '../components/DeferredMount';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getPageMeta } from '../config/seoConfig';
import { SeoHead } from '../hooks/useSeo';
import { organizationSchema, localBusinessSchema } from '../hooks/useJsonLd';

const RecentWork = lazy(() => import('../sections/RecentWork'));
const WhatWeFix = lazy(() => import('../sections/WhatWeFix'));
const Approach = lazy(() => import('../sections/Approach'));
const Testimonials = lazy(() => import('../sections/Testimonials'));
const Pricing = lazy(() => import('../sections/Pricing'));
const BookingForm = lazy(() => import('../sections/BookingForm'));
const FAQ = lazy(() => import('../sections/FAQ'));
const Footer = lazy(() => import('../sections/Footer'));
const FloatingBooking = lazy(() => import('../components/FloatingBooking'));
const CookieBanner = lazy(() => import('../components/CookieBanner'));

const SectionFallback = ({ className = 'h-64' }: { className?: string }) => (
  <div className={className} aria-hidden="true" />
);

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const cookieTriggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('webcolift-theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('webcolift-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('webcolift-theme', 'light');
      }
      return next;
    });
  };

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#F4F4F5] dark:bg-[#0C0C0B]">
      <SeoHead meta={getPageMeta('home')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />
      <Hero />
      <TrustBanner />
      <DeferredMount fallback={<SectionFallback className="h-[720px]" />} rootMargin="800px 0px">
        <Suspense fallback={<SectionFallback className="h-[720px]" />}>
          <WhatWeFix />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[520px]" />}>
        <Suspense fallback={<SectionFallback className="h-[520px]" />}>
          <RecentWork />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[520px]" />}>
        <Suspense fallback={<SectionFallback className="h-[520px]" />}>
          <Approach />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[420px]" />}>
        <Suspense fallback={<SectionFallback className="h-[420px]" />}>
          <Testimonials />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[560px]" />}>
        <Suspense fallback={<SectionFallback className="h-[560px]" />}>
          <Pricing />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[640px]" />}>
        <Suspense fallback={<SectionFallback className="h-[640px]" />}>
          <BookingForm />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={<SectionFallback className="h-[600px]" />}>
        <Suspense fallback={<SectionFallback className="h-[600px]" />}>
          <FAQ />
        </Suspense>
      </DeferredMount>
      <div ref={cookieTriggerRef} className="h-1" aria-hidden="true" />
      <DeferredMount fallback={<SectionFallback className="h-48" />}>
        <Suspense fallback={<SectionFallback className="h-48" />}>
          <Footer />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={null} rootMargin="1200px 0px">
        <Suspense fallback={null}>
          <CookieBanner triggerRef={cookieTriggerRef} autoDismissMs={12000} />
        </Suspense>
      </DeferredMount>
      <DeferredMount fallback={null} rootMargin="1600px 0px">
        <Suspense fallback={null}>
          <FloatingBooking />
        </Suspense>
      </DeferredMount>
    </div>
  );
}
