import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: '$299',
    goal: 'Lift your PageSpeed score from 60 -> 90+',
    features: [
      'Free Audit',
      'Core Web Vitals Optimization (LCP, CLS, INP)',
      'Image Optimization - compress, resize, WebP conversion',
      'Render-blocking and cache fixes',
      'Font loading optimization',
      'Accessibility and SEO structure improvements',
      'Google Analytics 4 installation',
      'Microsoft Clarity integration',
    ],
    complementary: 'Google Analytics 4 installation',
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$499',
    goal: 'Transform your existing site into a conversion-ready platform.',
    features: [
      'Full site migration and redesign',
      'All Starter Plan optimizations included',
      'SEO and accessibility enhancements',
      'Heatmap and behavior analysis via Microsoft Clarity',
      'Up to 3 new pages designed for conversion',
      'Analytics setup - GA4 + Clarity configured',
      'Before/After PageSpeed report',
    ],
    cta: 'Get Started',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$999+',
    goal: 'A brand new custom site built from scratch.',
    features: [
      'Custom website design - built from scratch',
      'CMS integration - Sanity, Strapi, Contentful, or Headless WordPress',
      'Full Core Web Vitals performance optimization',
      'SEO and accessibility setup',
      'Analytics and heatmap installation',
      'Responsive layouts - mobile, tablet, desktop',
      'Training and documentation',
    ],
    cta: 'Book a Call',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white dark:bg-[#141412] py-[100px] lg:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <div className="text-center mb-16 reveal">
          <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Simple, transparent pricing.
          </h2>
          <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA]">
            Fixed scope. No surprises. You know exactly what you're getting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 reveal ${
                plan.highlighted
                  ? 'bg-white dark:bg-[#141412] border-2 border-[#F7C1AA] shadow-[0px_16px_48px_rgba(0,0,0,0.08)] z-10'
                  : 'bg-white dark:bg-[#141412] border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA]'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#F7C1AA] text-[#18181B] text-[11px] font-bold px-4 py-1 rounded-full tracking-wide uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-[40px] font-bold text-[#18181B] dark:text-[#FAFAFA]">
                    {plan.price}
                  </span>
                  {plan.price !== '$999+' && (
                    <span className="text-sm text-[#52525B] dark:text-[#A1A1AA]">/project</span>
                  )}
                </div>
                <p className="text-sm font-semibold text-[#3F3F46] dark:text-[#A1A1AA]">{plan.goal}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fi) => {
                  const isComplementary = plan.complementary && feature === plan.complementary;
                  return (
                    <li key={fi} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#22C55E] flex-shrink-0 mt-0.5" />
                      <div className="flex flex-col">
                        <span className="text-sm text-[#3F3F46] dark:text-[#A1A1AA]">
                          {feature}
                        </span>
                        {isComplementary && (
                          <span className="text-xs text-[#22C55E] font-medium mt-0.5">Complimentary</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <Link
                to="/#booking"
                className={`inline-flex items-center justify-center w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02] ${
                  plan.highlighted
                    ? 'bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B]'
                    : 'border-2 border-[#18181B] dark:border-[#FAFAFA] text-[#18181B] dark:text-[#FAFAFA] hover:bg-[#18181B] hover:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#18181B]'
                }`}
              >
                {plan.cta} &gt;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
