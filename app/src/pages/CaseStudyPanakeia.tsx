import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingForm from '../sections/BookingForm';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createArticleSchema } from '../hooks/useJsonLd';

export default function PanakeiaCaseStudy() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('case-study-panakeia')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createArticleSchema(
            'Panakeia Healthcare Platform Case Study — WCAG Accessibility',
            'Healthcare platform audit achieving WCAG AA compliance, 100% mobile ready, and improved performance.',
            'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png',
            'https://webcolift.com/case-study/panakeia'
          ))}
        </script>
      </Helmet>
      <main className="bg-white dark:bg-[#141412] min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#10B981]/10 to-[#6EE7B7]/10 dark:from-[#10B981]/5 dark:to-[#6EE7B7]/5 pt-32 pb-16 md:pb-24">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-[#10B981] hover:text-[#059669] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <h1 className="font-serif-display text-[48px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Panakeia Clinical Services
          </h1>

          <p className="text-xl text-[#3F3F46] dark:text-[#A1A1AA] mb-8">
            Healthcare Platform Audit & Mobile Responsiveness
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">WCAG Compliance</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">AA</div>
            </div>
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">Mobile Ready</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">100%</div>
            </div>
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">Score Lift</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">52 → 99</div>
            </div>
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">Industry</div>
              <div className="text-lg font-bold text-[#18181B] dark:text-[#FAFAFA]">Healthcare</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-[6%] py-16">
        {/* Featured Image */}
        <div className="mb-16 rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)]">
          <img
            src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png"
            alt="Panakeia Clinical Services healthcare platform accessibility redesign"
            className="w-full h-auto object-cover"
            width="900"
            height="506"
            loading="lazy"
            decoding="async"
            srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_400,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png 400w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png 640w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_900,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png 900w"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 640px, 900px"
          />
        </div>

        {/* Overview Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Overview</h2>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-4">
            Panakeia needed a comprehensive platform audit and overhaul. As a healthcare provider, accessibility and compliance were paramount. We rebuilt their platform with mobile-first design, ensuring WCAG AA standards and HIPAA-informed data handling.
          </p>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA]">
            The platform now serves patients with confidence, meeting the highest standards for healthcare digital accessibility.
          </p>
        </section>

        {/* Challenge Section */}
        <section className="mb-16 bg-[#F4F4F5] dark:bg-[#1A1A18] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-4">Challenge</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-[#10B981] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Poor mobile responsiveness</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#10B981] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Not WCAG AA compliant</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#10B981] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Low Lighthouse score: 52</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#10B981] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">HIPAA compliance concerns</span>
            </li>
          </ul>
        </section>

        {/* Solution Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Solution</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[#10B981] mb-3">1. Accessibility-First Rebuild</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Completely rebuilt the platform with WCAG AA standards at the core. Added proper ARIA labels, semantic HTML, and keyboard navigation support.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#10B981] mb-3">2. Mobile-First Design</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Implemented responsive design prioritizing mobile patient engagement. Touch-friendly interfaces and optimized forms for healthcare workflows.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#10B981] mb-3">3. Security & Compliance</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Implemented HIPAA-informed security practices with encrypted data handling, secure authentication, and audit trails.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="mb-16 bg-gradient-to-br from-[#10B981]/10 to-[#6EE7B7]/10 dark:from-[#10B981]/5 dark:to-[#6EE7B7]/5 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-8">Results</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">Lighthouse Score</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">99/100</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">↑ 90% improvement</p>
            </div>
            <div>
              <div className="text-sm text-[#10B981] font-semibold mb-2">Accessibility</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">WCAG AA</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">100% Compliant</p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['React', 'TypeScript', 'Accessibility (WCAG)', 'Responsive Design', 'Security', 'HIPAA', 'Encryption'].map((tech) => (
              <span
                key={tech}
                className="bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-medium"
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
