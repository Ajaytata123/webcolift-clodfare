import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import Approach from '../sections/Approach';
import Pricing from '../sections/Pricing';
import BookingForm from '../sections/BookingForm';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createWebPageSchema } from '../hooks/useJsonLd';
import { cloudinaryImage, cloudinarySrcSet } from '../lib/cloudinary';

const caseStudies = [
  {
    id: 'cds-digital',
    name: 'CDS Digital Solutions',
    category: 'Agency Website',
    description: 'Digital agency website redesign and speed optimization',
    shortDesc: 'Complete overhaul with sub-2s load times',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png',
    color: 'from-[#FF6B35] to-[#F7C1AA]',
    accentBg: 'bg-gradient-to-br from-[#FF6B35]/10 to-[#F7C1AA]/10',
    tagBg: 'bg-[#FF6B35]/10',
    tagText: 'text-[#FF6B35]',
    borderColor: 'border-[#FF6B35]',
  },
  {
    id: 'panakeia',
    name: 'Panakeia Clinical Services',
    category: 'Healthcare Platform',
    description: 'Healthcare platform audit and mobile responsiveness',
    shortDesc: 'WCAG AA compliant with HIPAA standards',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png',
    color: 'from-[#10B981] to-[#6EE7B7]',
    accentBg: 'bg-gradient-to-br from-[#10B981]/10 to-[#6EE7B7]/10',
    tagBg: 'bg-[#10B981]/10',
    tagText: 'text-[#10B981]',
    borderColor: 'border-[#10B981]',
  },
  {
    id: 'rajanna-agri',
    name: 'Rajanna Agri Farms',
    category: 'Dairy Farm Website',
    description: 'Dairy farm website build and local SEO',
    shortDesc: 'Built from scratch with local SEO targeting',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498139/Rajjana_web_i2oaft.png',
    color: 'from-[#D97706] to-[#FCD34D]',
    accentBg: 'bg-gradient-to-br from-[#D97706]/10 to-[#FCD34D]/10',
    tagBg: 'bg-[#D97706]/10',
    tagText: 'text-[#D97706]',
    borderColor: 'border-[#D97706]',
  },
  {
    id: 'homelyrent',
    name: 'HomelyRent.in',
    category: 'Rental Platform',
    description: 'Rental listing platform — conversion optimization',
    shortDesc: '40% increase in inquiry submissions',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto/v1781498137/homelyrentt_ne5ptd.png',
    color: 'from-[#3B82F6] to-[#93C5FD]',
    accentBg: 'bg-gradient-to-br from-[#3B82F6]/10 to-[#93C5FD]/10',
    tagBg: 'bg-[#3B82F6]/10',
    tagText: 'text-[#3B82F6]',
    borderColor: 'border-[#3B82F6]',
  },
];

export default function Portfolio() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('portfolio')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createWebPageSchema(
            'Portfolio — Case Studies & Web Performance Results | webColift',
            'See how we helped agencies, healthcare platforms, farms, and rental companies improve performance, conversions, and revenue.',
            'https://webcolift.com/portfolio'
          ))}
        </script>
      </Helmet>
      <div className="bg-white dark:bg-[#141412] min-h-screen pt-32 pb-20">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        {/* Header */}
        <div className="mb-20 reveal">
          <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Case Studies
          </h1>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] max-w-[600px]">
            Deep dives into our most impactful projects. Learn how we transformed these sites.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {caseStudies.map((study, index) => (
            <Link
              key={study.id}
              to={`/case-study/${study.id}`}
              className="group reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`bg-white dark:bg-[#1A1A18] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] overflow-hidden hover:border-[#18181B] dark:hover:border-[#FAFAFA] transition-all duration-300 h-full flex flex-col`}>
                {/* Image */}
                <div className={`relative w-full h-[240px] overflow-hidden bg-gradient-to-br ${study.color} bg-opacity-5`}>
                  {study.image ? (
                    <img
                      src={cloudinaryImage(study.image, 'c_limit,w_640,f_auto,q_auto:eco')}
                      alt={`${study.name} - ${study.category} case study`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.05] transition-transform duration-500"
                      width="640"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      srcSet={cloudinarySrcSet(study.image, [400, 640, 900], 'c_limit,f_auto,q_auto:eco')}
                      sizes="(max-width: 640px) 100vw, 640px"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${study.accentBg}`}>
                      <span className="text-[#52525B] dark:text-[#52525B]">Coming soon</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  {/* Tag */}
                  <div className={`${study.tagBg} ${study.tagText} inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 w-fit`}>
                    {study.category}
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2 group-hover:text-[#FF6B35] dark:group-hover:text-[#FF6B35] transition-colors">
                    {study.name}
                  </h2>

                  {/* Short Desc */}
                  <p className="text-sm text-[#3F3F46] dark:text-[#A1A1AA] mb-6 flex-1">
                    {study.shortDesc}
                  </p>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA] group-hover:gap-3 transition-all">
                    Read Case Study <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Approach Section */}
        <Approach />

        {/* Pricing Section */}
        <Pricing />

        {/* Booking Section */}
        <BookingForm />
      </div>
    </div>
    </PageLayout>
  );
}
