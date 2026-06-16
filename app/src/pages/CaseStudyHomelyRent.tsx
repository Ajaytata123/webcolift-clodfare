import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingForm from '../sections/BookingForm';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createArticleSchema } from '../hooks/useJsonLd';

export default function HomelyRentCaseStudy() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('case-study-homelyrent')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createArticleSchema(
            'HomelyRent Case Study — Conversion Optimization',
            'Rental platform conversion optimization: +40% inquiry lift, 75% abandonment reduction.',
            'https://webcolift.com/images/Logo-webcolift.png',
            'https://webcolift.com/case-study/homelyrent'
          ))}
        </script>
      </Helmet>
      <main className="bg-white dark:bg-[#141412] min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#3B82F6]/10 to-[#93C5FD]/10 dark:from-[#3B82F6]/5 dark:to-[#93C5FD]/5 pt-32 pb-16 md:pb-24">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-[#3B82F6] hover:text-[#1D4ED8] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <h1 className="font-serif-display text-[48px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            HomelyRent.in
          </h1>

          <p className="text-xl text-[#3F3F46] dark:text-[#A1A1AA] mb-8">
            Rental Listing Platform — Conversion Optimization
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Conversion Lift</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">+40%</div>
            </div>
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Performance</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">55 → 97</div>
            </div>
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Inquiries</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">↑ 40%</div>
            </div>
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Location</div>
              <div className="text-lg font-bold text-[#18181B] dark:text-[#FAFAFA]">Hyderabad</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-[6%] py-16">
        {/* Featured Image */}
        <div className="mb-16 rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)]">
          <img
            src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498137/homelyrentt_ne5ptd.png"
            alt="HomelyRent.in rental platform conversion optimization and performance"
            className="w-full h-auto object-cover"
            width="900"
            height="506"
            loading="lazy"
            decoding="async"
            srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_400,f_auto,q_auto/v1781498137/homelyrentt_ne5ptd.png 400w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498137/homelyrentt_ne5ptd.png 640w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_900,f_auto,q_auto/v1781498137/homelyrentt_ne5ptd.png 900w"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 640px, 900px"
          />
        </div>

        {/* Overview Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Overview</h2>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-4">
            HomelyRent.in was a functional rental listing platform but lacked optimization for conversions. We streamlined their listing flows and search UX to dramatically increase inquiry submissions. Every interaction was designed with the user's intent in mind.
          </p>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA]">
            The result: 40% increase in inquiry submissions and a 75% reduction in page abandonment.
          </p>
        </section>

        {/* Challenge Section */}
        <section className="mb-16 bg-[#F4F4F5] dark:bg-[#1A1A18] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-4">Challenge</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-[#3B82F6] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">High page abandonment rate</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#3B82F6] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Complex listing flow</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#3B82F6] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Low search UX efficiency</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#3B82F6] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Lighthouse score: 55</span>
            </li>
          </ul>
        </section>

        {/* Solution Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Solution</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[#3B82F6] mb-3">1. Listing Flow Optimization</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Redesigned the listing creation process, reducing steps and complexity. Implemented progressive disclosure to show only relevant information at each stage.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#3B82F6] mb-3">2. Search UX Redesign</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Completely redesigned the search experience with filters, sorting, and map integration. Made property discovery intuitive and efficient.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#3B82F6] mb-3">3. Inquiry Conversion Funnels</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Added prominent inquiry CTAs, optimized form fields, and implemented quick contact options. A/B tested all conversion touchpoints.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="mb-16 bg-gradient-to-br from-[#3B82F6]/10 to-[#93C5FD]/10 dark:from-[#3B82F6]/5 dark:to-[#93C5FD]/5 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-8">Results</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Inquiry Lift</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">+40%</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">More submissions</p>
            </div>
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Abandonment</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">↓ 75%</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">Fewer drop-offs</p>
            </div>
            <div>
              <div className="text-sm text-[#3B82F6] font-semibold mb-2">Performance</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">97/100</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">Lighthouse Score</p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['React', 'Conversion Optimization', 'A/B Testing', 'Analytics', 'Map Integration', 'Performance', 'UX Design'].map((tech) => (
              <span
                key={tech}
                className="bg-[#3B82F6]/10 text-[#3B82F6] px-4 py-2 rounded-full text-sm font-medium"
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
