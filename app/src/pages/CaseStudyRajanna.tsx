import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingForm from '../sections/BookingForm';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createArticleSchema } from '../hooks/useJsonLd';

export default function RajannaCaseStudy() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('case-study-rajanna')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createArticleSchema(
            'Rajanna Agri Farms Case Study — Local SEO & Website Build',
            'Built agricultural website from scratch with rustic design and local SEO optimization.',
            'https://webcolift.com/images/Logo-webcolift.png',
            'https://webcolift.com/case-study/rajanna-agri'
          ))}
        </script>
      </Helmet>
      <main className="bg-white dark:bg-[#141412] min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#D97706]/10 to-[#FCD34D]/10 dark:from-[#D97706]/5 dark:to-[#FCD34D]/5 pt-32 pb-16 md:pb-24">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-[#D97706] hover:text-[#B45309] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <h1 className="font-serif-display text-[48px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Rajanna Agri Farms
          </h1>

          <p className="text-xl text-[#3F3F46] dark:text-[#A1A1AA] mb-8">
            Dairy Farm Website Build & Local SEO
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">Performance</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">45 → 95</div>
            </div>
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">SEO Ranking</div>
              <div className="text-3xl font-bold text-[#18181B] dark:text-[#FAFAFA]">↑ 15</div>
            </div>
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">Built From</div>
              <div className="text-lg font-bold text-[#18181B] dark:text-[#FAFAFA]">Scratch</div>
            </div>
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">Industry</div>
              <div className="text-lg font-bold text-[#18181B] dark:text-[#FAFAFA]">Agriculture</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-[6%] py-16">
        {/* Featured Image */}
        <div className="mb-16 rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)]">
          <img
            src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498139/Rajjana_web_i2oaft.png"
            alt="Rajanna Agri Farms dairy farm website design and local SEO"
            className="w-full h-auto object-cover"
            width="900"
            height="506"
            loading="lazy"
            decoding="async"
            srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_400,f_auto,q_auto/v1781498139/Rajjana_web_i2oaft.png 400w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498139/Rajjana_web_i2oaft.png 640w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_900,f_auto,q_auto/v1781498139/Rajjana_web_i2oaft.png 900w"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 640px, 900px"
          />
        </div>

        {/* Overview Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Overview</h2>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-4">
            Rajanna Agri Farms had no digital presence. We built their website from the ground up, focusing on local SEO to reach surrounding villages and wholesale buyers. The design reflects trust, quality, and their agricultural heritage.
          </p>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA]">
            The result is a clean, rustic design that communicates their brand values while ranking for local dairy and farm-related searches.
          </p>
        </section>

        {/* Challenge Section */}
        <section className="mb-16 bg-[#F4F4F5] dark:bg-[#1A1A18] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-4">Challenge</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-[#D97706] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">No existing web presence</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#D97706] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Need for local SEO targeting</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#D97706] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Limited budget and timeline</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#D97706] font-bold">•</span>
              <span className="text-[#3F3F46] dark:text-[#A1A1AA]">Need for trust-building design</span>
            </li>
          </ul>
        </section>

        {/* Solution Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Solution</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[#D97706] mb-3">1. Complete Website Build</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Built a new site from scratch featuring product showcases, farm information, and contact forms optimized for lead generation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#D97706] mb-3">2. Local SEO Optimization</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Implemented local schema markup, Google Business Profile optimization, and targeted keywords for surrounding villages and wholesale buyers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#D97706] mb-3">3. Rustic Design System</h3>
              <p className="text-[#3F3F46] dark:text-[#A1A1AA]">
                Created a warm, trustworthy visual identity that reflects their agricultural heritage while maintaining modern web standards.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="mb-16 bg-gradient-to-br from-[#D97706]/10 to-[#FCD34D]/10 dark:from-[#D97706]/5 dark:to-[#FCD34D]/5 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-8">Results</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">Performance Score</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">95/100</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">↑ 110% improvement</p>
            </div>
            <div>
              <div className="text-sm text-[#D97706] font-semibold mb-2">Local Search Rank</div>
              <div className="text-2xl font-bold text-[#18181B] dark:text-[#FAFAFA]">Position 1-3</div>
              <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mt-2">Key local keywords</p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {['React', 'Local SEO', 'Schema Markup', 'Google Business', 'Performance', 'Responsive Design', 'Analytics'].map((tech) => (
              <span
                key={tech}
                className="bg-[#D97706]/10 text-[#D97706] px-4 py-2 rounded-full text-sm font-medium"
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
