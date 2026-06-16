import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Zap, Layout as LayoutIcon, BarChart3, Globe, Shield, Settings, FileSearch, Image, Code2, Headphones, TrendingUp } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createWebPageSchema } from '../hooks/useJsonLd';

const serviceCategories = [
  {
    title: 'Site Repairs',
    subtitle: 'Fix what is broken and slow.',
    icon: Zap,
    color: '#F7C1AA',
    services: [
      {
        title: 'Performance Audit',
        description: 'We inspect the site, isolate the bottlenecks, and hand you a simple fix list in priority order.',
        icon: FileSearch,
      },
      {
        title: 'Core Web Vitals Fix',
        description: 'We improve the metrics Google cares about most: loading speed, stability, and interaction response.',
        icon: TrendingUp,
      },
      {
        title: 'Image Optimization',
        description: 'We compress, resize, and modernize images without making them look flat or blurry.',
        icon: Image,
      },
      {
        title: 'Cache & Render Fixes',
        description: 'We remove render-blockers, improve caching, and make repeat visits feel instant.',
        icon: Settings,
      },
    ],
  },
  {
    title: 'Web Solutions',
    subtitle: 'Build what you need from scratch.',
    icon: LayoutIcon,
    color: '#A1C6EA',
    services: [
      {
        title: 'Custom Web Design',
        description: 'A custom site built for your business, with clean code, fast loading, and clear calls to action.',
        icon: Code2,
      },
      {
        title: 'CMS Integration',
        description: 'We connect your site to a CMS so your team can update content without touching code.',
        icon: Globe,
      },
      {
        title: 'Analytics Setup',
        description: 'We install GA4 and Clarity so you can see traffic, clicks, and drop-off points.',
        icon: BarChart3,
      },
      {
        title: 'SEO Structure',
        description: 'Clean headings, URLs, schema, and sitemaps that help Google understand the page structure.',
        icon: TrendingUp,
      },
    ],
  },
  {
    title: 'Ongoing Support',
    subtitle: 'Keep your site running smoothly.',
    icon: Headphones,
    color: '#D4C4B8',
    services: [
      {
        title: 'Maintenance Plans',
        description: 'Regular updates, backups, security checks, and performance reviews keep the site healthy.',
        icon: Shield,
      },
      {
        title: 'Consulting',
        description: 'Not sure what to fix first? We review your goals, audit the setup, and give you a clear roadmap.',
        icon: FileSearch,
      },
      {
        title: 'Platform Migration',
        description: 'Moving platforms? We handle the migration carefully so nothing important breaks.',
        icon: Globe,
      },
      {
        title: 'Team Training',
        description: 'We document the site and walk your team through it so future edits stay simple.',
        icon: Settings,
      },
    ],
  },
];

export default function Services() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('services')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createWebPageSchema(
            'Services - Website Optimization & Web Design | webColift',
            'Performance audits, Core Web Vitals optimization, image compression, custom web design, and CMS integration.',
            'https://webcolift.com/services'
          ))}
        </script>
      </Helmet>

      <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] pt-28 pb-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="reveal">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#71717A] bg-white dark:bg-[#1A1A1A] mb-8">
              <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA] tracking-[0.08em] uppercase">
                What we do
              </span>
            </div>
            <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6 max-w-[700px]">
              Services that make your website work harder.
            </h1>
            <p className="text-base leading-7 text-[#3F3F46] dark:text-[#A1A1AA] max-w-[560px] mb-8">
              No filler packages. Every service below solves a specific problem, and we can recommend the right one after a free audit.
            </p>
            <Link
              to="/#booking"
              className="inline-flex items-center gap-2 bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-base font-medium px-7 py-3.5 rounded-2xl hover:scale-[1.02] transition-transform duration-300 w-fit"
            >
              Book Free Audit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {serviceCategories.map((category, ci) => (
        <section
          key={ci}
          className={`py-20 ${ci % 2 === 0 ? 'bg-white dark:bg-[#141412]' : 'bg-[#F4F4F5] dark:bg-[#0C0C0B]'}`}
        >
          <div className="max-w-[1200px] mx-auto px-[6%]">
            <div className="flex items-center gap-4 mb-4 reveal">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: category.color + '25' }}
              >
                <category.icon
                  className="w-5 h-5"
                  style={{ color: category.color === '#D4C4B8' ? '#8C8B86' : category.color }}
                />
              </div>
              <div>
                <h2 className="font-serif-display text-[36px] lg:text-[48px] font-normal leading-[1.05] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA]">
                  {category.title}
                </h2>
              </div>
            </div>
            <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] mb-12 ml-14 reveal">
              {category.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {category.services.map((service, si) => (
                <div
                  key={si}
                  className="group bg-white dark:bg-[#1A1A18] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-7 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 reveal"
                  style={{ transitionDelay: `${si * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: category.color + '20' }}
                    >
                      <service.icon
                        className="w-5 h-5"
                        style={{ color: category.color === '#D4C4B8' ? '#8C8B86' : category.color }}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#F7E1D8] dark:bg-[#1A1410] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%] text-center reveal">
          <h2 className="font-serif-display text-[36px] lg:text-[48px] font-normal leading-[1.05] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Not sure what you need?
          </h2>
          <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] mb-8 max-w-[480px] mx-auto">
            Start with a free audit. We will tell you what is worth fixing first, with no pressure to commit.
          </p>
          <Link
            to="/#booking"
            className="inline-flex items-center gap-2 bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-base font-medium px-7 py-3.5 rounded-2xl hover:scale-[1.02] transition-transform duration-300"
          >
            Get Your Free Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
