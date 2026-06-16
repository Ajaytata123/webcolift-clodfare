import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingForm from '../sections/BookingForm';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createArticleSchema } from '../hooks/useJsonLd';

export default function CDSCaseStudy() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('case-study-cds')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createArticleSchema(
            'CDS Digital Solutions Case Study — Agency Website Redesign',
            'How we redesigned CDS Digital Solutions website, achieving 99 Lighthouse score, sub-2s load times, and modern design system.',
            'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png',
            'https://webcolift.com/case-study/cds-digital'
          ))}
        </script>
      </Helmet>
      <main className="bg-white dark:bg-[#141412] min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#FF6B35]/10 to-[#F7C1AA]/10 dark:from-[#FF6B35]/5 dark:to-[#F7C1AA]/5 pt-32 pb-16 md:pb-24">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-[#FF6B35] hover:text-[#D94E1F] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <h1 className="font-serif-display text-[48px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            CDS Digital Solutions
          </h1>

          <p className="text-xl text-[#3F3F46] dark:text-[#A1A1AA] mb-8">
            Agency Website Redesign & Speed Optimization
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Performance Gain</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">60 → 99</div>
            </div>
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Load Time</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">&lt; 2s</div>
            </div>
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Lighthouse</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">99</div>
            </div>
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Industry</div>
              <div className="text-lg font-bold text-[#18181B] dark:text-[#FAFAFA]">Digital Agency</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-[6%] py-16">
        {/* Featured Image */}
        <div className="mb-16 rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)]">
          <img
            src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png"
            alt="CDS Digital Solutions agency website before and after redesign"
            className="w-full h-auto object-cover"
            width="900"
            height="506"
            loading="lazy"
            decoding="async"
            srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_400,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png 400w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png 640w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_900,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png 900w"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 640px, 900px"
          />
        </div>

        {/* Overview Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Overview</h2>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-4">
            CDS Digital Solutions needed a complete overhaul of their agency website. The existing site was outdated, slow, and didn't reflect their technical capabilities. We rebuilt it from the ground up with a focus on performance and modern design.
          </p>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA]">
            The result: sub-2 second load times, custom animations, and a design system that communicates technical expertise and trustworthiness.
          </p>
        </section>

        {/* Challenge Section */}
        <section className="mb-16 bg-[#F4F4F5] dark:bg-[#1A1A18] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-4">Challenge</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-[#FF6B35] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Homepage load time: 4.2 seconds</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#FF6B35] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">No mobile optimization</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#FF6B35] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Lighthouse score: 60</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#FF6B35] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Outdated design system</span>
            </li>
          </ul>
        </section>

        {/* Solution Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Solution</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[#FF6B35] mb-3">1. Performance Optimization</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Implemented modern image optimization, code splitting, and lazy loading. Used WebP formats and CDN distribution to achieve sub-2s load times.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#FF6B35] mb-3">2. Design System Rebuild</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Created a comprehensive design system with reusable components, consistent typography, and a modern color palette that reflects their brand values.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#FF6B35] mb-3">3. Custom Animations</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Added subtle, purposeful animations that enhance user experience without compromising performance metrics.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="mb-16 bg-gradient-to-br from-[#FF6B35]/10 to-[#F7C1AA]/10 dark:from-[#FF6B35]/5 dark:to-[#F7C1AA]/5 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-8">Results</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Load Time</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">1.8 seconds</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">↓ 57% faster than before</p>
            </div>
            <div>
              <div className="text-sm text-[#FF6B35] font-semibold mb-2">Lighthouse Score</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">99/100</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">↑ 65% improvement</p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'WebP Images', 'CDN', 'Core Web Vitals'].map((tech) => (
              <span
                key={tech}
                className="bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Booking Section */}
        <BookingForm />
      </div>
    </main>
    </PageLayout>
  );
}
