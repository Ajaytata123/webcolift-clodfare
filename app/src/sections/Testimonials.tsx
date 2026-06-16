import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'WebColift turned our site into something people trust instantly. The page speed jump was obvious, but the real win was the quality of leads after launch.',
    name: 'Sathish',
    company: 'CEO, CDS Digital Solutions',
  },
  {
    quote:
      'They understood both the technical bottlenecks and the conversion problems. The redesign felt calmer, clearer, and much easier for patients to use.',
    name: 'Shiva Krishna',
    company: 'Founder, Panakeia Clinical Services',
  },
  {
    quote:
      'We finally have a website that brings in real inquiries. The layout is cleaner, the mobile experience is stronger, and local search started working for us.',
    name: 'Raj Kumar',
    company: 'Rajanna Agri Farms',
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: false });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = () => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  };

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-[80px] lg:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <div className="mb-12 lg:mb-16 reveal max-w-[760px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-white/80 dark:bg-white/5 px-4 py-2 mb-5">
            <Quote className="w-4 h-4 text-[#D4A088]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#52525B] dark:text-[#A1A1AA]">
              Client stories
            </span>
          </div>
          <h2 className="font-serif-display text-[36px] sm:text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Trusted by teams who wanted sharper pages and calmer UX.
          </h2>
          <p className="text-base sm:text-lg leading-7 text-[#3F3F46] dark:text-[#A1A1AA] max-w-[620px]">
            A few words from clients who wanted a site that loads faster, feels clearer, and turns traffic into real business.
          </p>
        </div>

        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <article
              key={index}
              className="relative bg-white dark:bg-[#141412] rounded-3xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-7 sm:p-8 reveal hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-6 right-6 text-[#F7C1AA] opacity-60">
                <Quote className="w-7 h-7" />
              </div>
              <div className="mb-5 flex gap-1 text-[#F7C1AA]">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p className="text-[15px] sm:text-[17px] leading-7 text-[#18181B] dark:text-[#FAFAFA] mb-7 pr-4">
                “{t.quote}”
              </p>
              <div className="pt-5 border-t border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)]">
                <p className="text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                  {t.name}
                </p>
                <p className="text-[13px] text-[#52525B] dark:text-[#A1A1AA] mt-1">
                  {t.company}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="md:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {testimonials.map((t, index) => (
                <article
                  key={index}
                  className="flex-[0_0_88%] min-w-0 relative bg-white dark:bg-[#141412] rounded-3xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                >
                  <div className="absolute top-5 right-5 text-[#F7C1AA] opacity-60">
                    <Quote className="w-6 h-6" />
                  </div>
                  <div className="mb-5 flex gap-1 text-[#F7C1AA] text-sm">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <p className="text-[15px] leading-7 text-[#18181B] dark:text-[#FAFAFA] mb-6 pr-4">
                    “{t.quote}”
                  </p>
                  <div className="pt-4 border-t border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)]">
                    <p className="text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                      {t.name}
                    </p>
                    <p className="text-[13px] text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.company}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] dark:border-[#27272A] hover:bg-[#F4F4F5] dark:hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-[#18181B] dark:text-[#FAFAFA]" aria-hidden="true" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, index) => (
                <span
                  key={index}
                  className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8] dark:bg-[#3F3F46]"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] dark:border-[#27272A] hover:bg-[#F4F4F5] dark:hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5 text-[#18181B] dark:text-[#FAFAFA]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
