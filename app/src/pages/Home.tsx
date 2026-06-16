import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navigation from '../sections/Navigation';
import Hero from '../sections/Hero';
import TrustBanner from '../sections/TrustBanner';
import WhatWeFix from '../sections/WhatWeFix';
import RecentWork from '../sections/RecentWork';
import Approach from '../sections/Approach';
import Testimonials from '../sections/Testimonials';
import Pricing from '../sections/Pricing';
import BookingForm from '../sections/BookingForm';
import FAQ from '../sections/FAQ';
import Footer from '../sections/Footer';
import FloatingBooking from '../components/FloatingBooking';
import CookieBanner from '../components/CookieBanner';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getPageMeta } from '../config/seoConfig';
import { SeoHead } from '../hooks/useSeo';
import { organizationSchema, localBusinessSchema } from '../hooks/useJsonLd';
import { useRef } from 'react';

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
      <WhatWeFix />
      <RecentWork />
      <Approach />
      <Testimonials />
      <Pricing />
      <BookingForm />
      <FAQ />
      <div ref={cookieTriggerRef} className="h-1" aria-hidden="true" />
      <Footer />
      <CookieBanner triggerRef={cookieTriggerRef} autoDismissMs={12000} />
      <FloatingBooking />
    </div>
  );
}
