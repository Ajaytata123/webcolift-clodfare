import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What is a website performance audit?',
    answer:
      'A comprehensive analysis of your website\'s speed, user experience, and conversion potential. We use tools like Google PageSpeed Insights, Lighthouse, and real user monitoring to identify bottlenecks that cost you visitors and revenue. You get a detailed report with prioritized fixes.',
  },
  {
    question: 'How long does it take to see results?',
    answer:
      'Most clients see measurable improvements within 1-2 weeks. PageSpeed score improvements are immediate after implementation. Conversion rate changes typically show within 2-4 weeks once we have enough traffic data to measure statistically.',
  },
  {
    question: 'Do you work with WordPress sites?',
    answer:
      'Yes, WordPress is our most common platform. We also work with Next.js, Astro, React, Shopify, Webflow, and custom builds. The optimization principles apply universally — only the implementation details change.',
  },
  {
    question: 'What are Core Web Vitals and why do they matter?',
    answer:
      'Core Web Vitals are Google\'s official metrics for measuring user experience: LCP (loading speed), CLS (visual stability), and INP (interactivity). They directly impact your Google search rankings and determine whether visitors stay or leave.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Our Starter plan begins at $299 for a focused performance optimization. The Growth plan at $499 includes redesign work. Premium custom builds start at $999. Every project starts with a free audit so you know exactly what you need before spending anything.',
  },
  {
    question: 'Do you offer ongoing maintenance after the project?',
    answer:
      'Yes. We offer monthly maintenance retainers that include performance monitoring, security updates, content changes, and quarterly audits. Most Growth and Premium clients choose this to keep their scores high over time.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Fill out the form above with your website URL and goals. We\'ll run a free audit within 48 hours and send you a video walkthrough of what we found, along with a fixed-price quote for the fixes.',
  },
  {
    question: 'Will my site go down during optimization?',
    answer:
      'No. We work on staging environments first and schedule deployments during your lowest-traffic hours. All changes are tested before going live, and we maintain full backups throughout the process.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-white dark:bg-[#141412] py-[100px] lg:py-[120px]">
      <div className="max-w-[800px] mx-auto px-[6%]">
        <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-16 reveal">
          Common questions.
        </h2>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-[rgba(0,0,0,0.08)] dark:border-[rgba(255,255,255,0.08)] reveal"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => toggle(index)}
                type="button"
                aria-expanded={openIndex === index}
                aria-controls={`faq-panel-${index}`}
                className="w-full flex items-center justify-between py-5 text-left group"
              >
                <span className="text-[17px] font-medium text-[#18181B] dark:text-[#FAFAFA] pr-4">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F4F4F5] dark:bg-[#1A1A18] flex items-center justify-center group-hover:bg-[#F7E1D8] dark:group-hover:bg-[#2A1F1A] transition-colors">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4 text-[#18181B] dark:text-[#FAFAFA]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#18181B] dark:text-[#FAFAFA]" />
                  )}
                </span>
              </button>
              <div
                id={`faq-panel-${index}`}
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-[400px] opacity-100 pb-5' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
