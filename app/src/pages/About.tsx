import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Target, Heart, Eye, Users, TrendingUp, MapPin, Mail } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { SeoHead } from '../hooks/useSeo';
import { getPageMeta } from '../config/seoConfig';
import { createWebPageSchema } from '../hooks/useJsonLd';

const values = [
  {
    title: 'Honesty over hype',
    description: 'We tell you what your site actually needs — not what makes us the most money. If a $300 fix will do the job, we will not sell you a $3000 package.',
    icon: Heart,
    color: '#F7C1AA',
  },
  {
    title: 'Data over guesswork',
    description: 'Every recommendation comes from real numbers. We use tools, not opinions, to decide what to fix and in what order.',
    icon: TrendingUp,
    color: '#A1C6EA',
  },
  {
    title: 'Clarity over complexity',
    description: 'We explain things in plain English. You should understand what we are doing and why — no technical gatekeeping.',
    icon: Eye,
    color: '#D4C4B8',
  },
  {
    title: 'Partnership over projects',
    description: 'We are not a one-and-done agency. Most clients stay with us for years because we treat their site like it is our own.',
    icon: Users,
    color: '#F7C1AA',
  },
];

const stats = [
  { number: '60 → 99', label: 'Average PageSpeed improvement' },
  { number: '15–30%', label: 'Revenue recovery for clients' },
  { number: '4.8s → 1.2s', label: 'Average load time reduction' },
  { number: '50+', label: 'Sites optimized' },
];

export default function About() {
  return (
    <PageLayout>
      <SeoHead meta={getPageMeta('about')} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createWebPageSchema(
            'About webColift — Web Performance Experts',
            'Learn about our mission to help businesses recover lost revenue through website optimization.',
            'https://webcolift.com/about'
          ))}
        </script>
      </Helmet>
      {/* Hero */}
      <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] pt-28 pb-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="reveal">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#71717A] bg-white dark:bg-[#1A1A1A] mb-8">
              <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA] tracking-[0.08em] uppercase">
                Who we are
              </span>
            </div>
            <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6 max-w-[750px]">
              A small team that cares about one thing: results.
            </h1>
            <p className="text-base leading-7 text-[#3F3F46] dark:text-[#A1A1AA] max-w-[560px]">
              We are not a big agency with layers of account managers. When you work with webColift, you work directly with the people building and optimizing your site.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white dark:bg-[#141412] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Story */}
            <div className="reveal">
              <h2 className="font-serif-display text-[36px] lg:text-[42px] font-normal leading-[1.1] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
                Why we started this.
              </h2>
              <div className="space-y-4 text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                <p>
                  We kept seeing the same story. Businesses spending thousands on beautiful websites that no one could find or that took forever to load. Sites that looked great in a designer's portfolio but failed the moment a real customer visited.
                </p>
                <p>
                  The problem was not the design — it was that no one was looking at what actually mattered. Does it load in under 3 seconds? Can someone buy something on their phone without frustration? Does Google even know the site exists?
                </p>
                <p>
                  webColift exists to fix that gap. We combine the technical work of speed optimization with the business thinking of conversion rate optimization. The result: websites that look good AND perform.
                </p>
              </div>
            </div>

            {/* Right - Stats */}
            <div className="reveal">
              <div className="bg-[#F4F4F5] dark:bg-[#0C0C0B] rounded-2xl p-8 lg:p-10">
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, index) => (
                    <div key={index}>
                      <p className="font-serif-display text-[32px] lg:text-[40px] font-normal text-[#18181B] dark:text-[#FAFAFA] leading-none mb-2">
                        {stat.number}
                      </p>
                      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Think */}
      <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="mb-14 reveal">
            <h2 className="font-serif-display text-[36px] lg:text-[42px] font-normal leading-[1.1] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
              How we think.
            </h2>
            <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] max-w-[500px]">
              Four principles that guide every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#141412] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-7 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 reveal"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: value.color + '25' }}
                  >
                    <value.icon
                      className="w-5 h-5"
                      style={{ color: value.color === '#D4C4B8' ? '#8C8B86' : value.color }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                      {value.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-[#F7E1D8] dark:bg-[#1A1410] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="reveal">
              <h2 className="font-serif-display text-[36px] lg:text-[42px] font-normal leading-[1.1] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
                What makes us different.
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'We start with a free audit',
                    desc: 'Not a sales call. An actual audit. You get real data about your site before you spend a single dollar.',
                  },
                  {
                    title: 'You talk to the builder, not a salesperson',
                    desc: 'No account managers. No handoffs. The person you speak with is the person doing the work.',
                  },
                  {
                    title: 'We measure everything',
                    desc: 'Before we start, we record your current scores. After we finish, we show you the difference. Numbers do not lie.',
                  },
                  {
                    title: 'We teach as we go',
                    desc: 'You will understand your site better when we are done. We document everything and train your team.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-[#D4A088] font-semibold text-sm mt-1 flex-shrink-0">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Target/Focus Visual */}
            <div className="flex items-center justify-center reveal">
              <div className="relative w-[300px] h-[300px] lg:w-[360px] lg:h-[360px]">
                {/* Concentric circles */}
                <div className="absolute inset-0 rounded-full border-2 border-[#D4A088]/20" />
                <div className="absolute inset-8 rounded-full border-2 border-[#D4A088]/30" />
                <div className="absolute inset-16 rounded-full border-2 border-[#D4A088]/40" />
                <div className="absolute inset-24 rounded-full border-2 border-[#D4A088]/50" />
                {/* Center dot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[#D4A088]" />
                </div>
                {/* Crosshairs */}
                <div className="absolute top-1/2 left-0 right-0 h-px bg-[#D4A088]/20" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#D4A088]/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-white dark:bg-[#141412] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 reveal">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#F7C1AA]/20 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-[#F7C1AA]" />
              </div>
              <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                Based in
              </h3>
              <p className="text-[15px] text-[#3F3F46] dark:text-[#A1A1AA]">
                Hyderabad, Telangana, India
              </p>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                Serving clients worldwide
              </p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#A1C6EA]/20 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-[#A1C6EA]" />
              </div>
              <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                Email
              </h3>
              <a
                href="mailto:hi@webcolift.com"
                className="text-[15px] text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-[#FAFAFA] transition-colors"
              >
                hi@webcolift.com
              </a>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                We reply within 24 hours
              </p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#D4C4B8]/30 flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-[#8C8B86]" />
              </div>
              <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                Response time
              </h3>
              <p className="text-[15px] text-[#3F3F46] dark:text-[#A1A1AA]">
                Free audit in 48 hours
              </p>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                Project kickoff within one week
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-20">
        <div className="max-w-[1200px] mx-auto px-[6%] text-center reveal">
          <h2 className="font-serif-display text-[36px] lg:text-[42px] font-normal leading-[1.1] tracking-[-0.5px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Ready to meet your site's potential?
          </h2>
          <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] mb-8 max-w-[480px] mx-auto">
            One free audit. Real data. A clear plan. No commitment required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/#booking"
              className="inline-flex items-center gap-2 bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-base font-medium px-7 py-3.5 rounded-2xl hover:scale-[1.02] transition-transform duration-300"
            >
              Book Free Audit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#3F3F46] dark:text-[#A1A1AA] text-base font-medium hover:text-[#18181B] dark:hover:text-[#FAFAFA] transition-colors"
            >
              See our services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
