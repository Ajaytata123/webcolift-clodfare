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
    subtitle: 'Fix what is broken and slow',
    icon: Zap,
    color: '#F7C1AA',
    services: [
      {
        title: 'Performance Audit',
        description: 'We run your site through professional tools and manual checks. You get a clear report showing exactly what is slowing you down and what to fix first.',
        icon: FileSearch,
      },
      {
        title: 'Core Web Vitals Fix',
        description: 'Google measures three things: how fast your page loads, how stable it is, and how quickly it responds to clicks. We fix all three so your site ranks better.',
        icon: TrendingUp,
      },
      {
        title: 'Image Optimization',
        description: 'Oversized images are the #1 cause of slow sites. We compress, resize, and convert to modern formats without losing quality.',
        icon: Image,
      },
      {
        title: 'Cache & Render Fixes',
        description: 'We remove code that blocks your page from showing, set up proper caching, and make sure repeat visitors get lightning-fast loads.',
        icon: Settings,
      },
    ],
  },
  {
    title: 'Web Solutions',
    subtitle: 'Build what you need from scratch',
    icon: LayoutIcon,
    color: '#A1C6EA',
    services: [
      {
        title: 'Custom Web Design',
        description: 'A new site built specifically for your business. Clean code, fast loading, and designed to turn visitors into customers.',
        icon: Code2,
      },
      {
        title: 'CMS Integration',
        description: 'We connect your site to a content management system — Sanity, Strapi, WordPress, or Contentful — so you can update content without touching code.',
        icon: Globe,
      },
      {
        title: 'Analytics Setup',
        description: 'We install Google Analytics 4 and Microsoft Clarity so you can see where visitors come from, what they click, and where they drop off.',
        icon: BarChart3,
      },
      {
        title: 'SEO Structure',
        description: 'Proper headings, clean URLs, schema markup, and sitemaps that help Google understand and rank your site higher.',
        icon: TrendingUp,
      },
    ],
  },
  {
    title: 'Ongoing Support',
    subtitle: 'Keep your site running smoothly',
    icon: Headphones,
    color: '#D4C4B8',
    services: [
      {
        title: 'Maintenance Plans',
        description: 'Regular updates, security patches, backups, and performance checks. Think of it as insurance for your website.',
        icon: Shield,
      },
      {
        title: 'Consulting',
        description: 'Not sure what your site needs? We review your goals, analyze your current setup, and give you a clear roadmap.',
        icon: FileSearch,
      },
      {
        title: 'Platform Migration',
        description: 'Moving from WordPress to a modern stack? Or vice versa? We handle the migration without breaking anything.',
        icon: Globe,
      },
      {
        title: 'Team Training',
        description: 'We document everything and walk your team through managing the site. No technical knowledge required.',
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
            'Services — Website Optimization & Web Design | webColift',
            'Performance audits, Core Web Vitals optimization, image compression, custom web design, and CMS integration.',
            'https://webcolift.com/services'
          ))}
        </script>
      </Helmet>
      {/* Hero */}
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
              No packages filled with things you do not need. Every service below solves a specific problem. Pick what matters to you, or let us recommend based on a free audit.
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

      {/* Service Categories */}
      {serviceCategories.map((category, ci) => (
        <section
          key={ci}
          className={`py-20 ${
            ci % 2 === 0
              ? 'bg-white dark:bg-[#141412]'
              : 'bg-[#F4F4F5] dark:bg-[#0C0C0B]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-[6%]">
            {/* Category Header */}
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

            {/* Service Cards */}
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

      {/* CTA Section */}
      <section className="bg-[#F7E1D8] dark:bg-[#1A1410] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%] text-center reveal">
          <h2 className="font-serif-display text-[36px] lg:text-[48px] font-normal leading-[1.05] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Not sure what you need?
          </h2>
          <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] mb-8 max-w-[480px] mx-auto">
            Start with a free audit. We will look at your site and tell you exactly what is worth fixing — no pressure, no upsell.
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
