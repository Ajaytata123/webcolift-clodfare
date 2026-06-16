import { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cloudinaryImage, cloudinarySrcSet } from '../lib/cloudinary';

const steps = [
  {
    number: '01',
    title: 'Client Onboarding',
    description:
      "We start by listening. Your goals, your audience, your ideas. We don't impose a direction - we align with what you're building toward.",
    image:
      'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498139/Cilent_Onboarding_glp1xa.jpg',
    accent: '#3B82F6',
  },
  {
    number: '02',
    title: 'Development and Feedback',
    description:
      'We work in clear stages and share progress as we go. No black box. You see every change and every improvement before handover.',
    image:
      'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498139/Development_Feedback_palewy.jpg',
    accent: '#8B5CF6',
  },
  {
    number: '03',
    title: 'Handover and Training',
    description:
      'You leave with a site you understand. We document everything, walk your team through it, and make sure nothing feels like a mystery.',
    image:
      'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498140/Handover_Training_ukhcai.jpg',
    accent: '#10B981',
  },
];

export default function Approach() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start' });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  const onSelect = () => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  };

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section
      id="approach"
      className="bg-[#F7E1D8] dark:bg-[#1A1410] py-[100px] lg:py-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-16 reveal">
          How we work with you.
        </h2>

        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#141412] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-8 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 reveal overflow-hidden"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 rounded-lg overflow-hidden h-48 w-full">
                <img
                  src={cloudinaryImage(step.image, 'c_limit,w_360,f_auto,q_auto:eco')}
                  alt={step.title}
                  width="640"
                  height="427"
                  loading="lazy"
                  decoding="async"
                  srcSet={cloudinarySrcSet(step.image, [240, 360, 480], 'c_limit,f_auto,q_auto:eco')}
                  sizes="(max-width: 768px) 320px, 360px"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="h-1 w-12 mb-6 rounded-full"
                style={{ backgroundColor: step.accent }}
              />

              <span
                className="font-serif-display text-[48px] font-light leading-none block mb-3"
                style={{
                  color: step.accent,
                }}
              >
                {step.number}
              </span>

              <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-3">
                {step.title}
              </h3>

              <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="md:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex-[0_0_80%] min-w-0 bg-white dark:bg-[#141412] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-6 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 overflow-hidden"
                >
                  <div className="mb-5 rounded-lg overflow-hidden h-32 w-full">
                    <img
                      src={cloudinaryImage(step.image, 'c_limit,w_360,f_auto,q_auto:eco')}
                      alt={step.title}
                      width="640"
                      height="427"
                      loading="lazy"
                      decoding="async"
                      srcSet={cloudinarySrcSet(step.image, [240, 360, 480], 'c_limit,f_auto,q_auto:eco')}
                      sizes="320px"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className="h-1 w-8 mb-4 rounded-full"
                    style={{ backgroundColor: step.accent }}
                  />

                  <span
                    className="font-serif-display text-[32px] font-light leading-none block mb-2"
                    style={{
                      color: step.accent,
                    }}
                  >
                    {step.number}
                  </span>

                  <h3 className="text-base font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-[#3F3F46] dark:text-[#A1A1AA] line-clamp-3">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous step"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] dark:border-[#27272A] hover:bg-[#FFF3F0] dark:hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-[#18181B] dark:text-[#FAFAFA]" aria-hidden="true" />
            </button>
            <div className="flex gap-1">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className="w-1.5 h-1.5 rounded-full bg-[#E4E4E7] dark:bg-[#27272A]"
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next step"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] dark:border-[#27272A] hover:bg-[#FFF3F0] dark:hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5 text-[#18181B] dark:text-[#FAFAFA]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
