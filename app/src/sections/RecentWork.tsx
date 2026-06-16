import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { cloudinaryImage, cloudinarySrcSet } from '../lib/cloudinary';

const projects = [
  {
    name: 'CDS Digital Solutions',
    description: 'Digital agency website redesign and speed optimization',
    scoreBefore: 60,
    scoreAfter: 99,
    note: 'Complete overhaul of their agency site with sub-2s load times, custom animations, and a modern design system that reflects their technical expertise.',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498140/CDS_.._f6sumx.png',
    caseStudyLink: '/case-study/cds-digital',
  },
  {
    name: 'Panakeia Clinical Services',
    description: 'Healthcare platform audit and mobile responsiveness',
    scoreBefore: 52,
    scoreAfter: 99,
    note: 'Healthcare platform rebuilt for mobile-first patient engagement. Accessibility-compliant with WCAG AA standards and HIPAA-informed data handling.',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498140/Panakeia.web_vhgy2f.png',
    caseStudyLink: '/case-study/panakeia',
  },
  {
    name: 'Rajanna Agri Farms',
    description: 'Dairy farm website build and local SEO',
    scoreBefore: 45,
    scoreAfter: 95,
    note: 'Built from scratch with local SEO targeting surrounding villages. Clean, rustic design that builds trust with farm visitors and wholesale buyers.',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498139/Rajjana_web_i2oaft.png',
    caseStudyLink: '/case-study/rajanna-agri',
  },
  {
    name: 'HomelyRent.in',
    description: 'Rental listing platform, Hyderabad — conversion optimization',
    scoreBefore: 55,
    scoreAfter: 97,
    note: 'Conversion rate optimization for a rental platform. Streamlined listing flows and search UX that increased inquiry submissions by 40%.',
    image: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/v1781498137/homelyrentt_ne5ptd.png',
    caseStudyLink: '/case-study/homelyrent',
  },
];

export default function RecentWork() {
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
    <section id="work" className="bg-white dark:bg-[#141412] py-[100px] lg:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <div className="mb-16 reveal">
          <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-4">
            Work that speaks.
          </h2>
          <p className="text-base text-[#3F3F46] dark:text-[#A1A1AA] max-w-[500px]">
            A selection of sites we've audited, rebuilt, and optimized.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Link
              key={index}
              to={project.caseStudyLink}
              className="group bg-white dark:bg-[#1A1A18] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-7 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300 reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              {project.image ? (
                <div className="relative w-full h-[180px] rounded-xl overflow-hidden mb-5 bg-[#F4F4F5] dark:bg-[#0C0C0B]">
                  <img
                    src={cloudinaryImage(project.image, 'c_limit,w_480,f_auto,q_auto:eco')}
                    alt={project.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    srcSet={cloudinarySrcSet(project.image, [320, 480, 640, 960], 'c_limit,f_auto,q_auto:eco')}
                    sizes="(max-width: 640px) 100vw, 640px"
                  />
                </div>
              ) : (
                <div className="relative w-full h-[180px] rounded-xl overflow-hidden mb-5 bg-gradient-to-br from-[#F7E1D8] to-[#F4F4F5] dark:from-[#1A1A18] dark:to-[#0C0C0B] flex items-center justify-center">
                  <span className="text-[#52525B] dark:text-[#52525B] text-sm font-medium">Coming soon</span>
                </div>
              )}

              {/* Content */}
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                  {project.name}
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F7E1D8] dark:bg-[#2A1F1A] text-[13px] font-semibold text-[#18181B] dark:text-[#F7C1AA]">
                  {project.scoreBefore} → {project.scoreAfter}
                </span>
              </div>

              <p className="text-sm text-[#52525B] dark:text-[#71717A] mb-3">
                {project.description}
              </p>

              <p className="text-sm leading-6 text-[#3F3F46] dark:text-[#A1A1AA] mb-4">
                {project.note}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-medium text-[#18181B] dark:text-[#FAFAFA] group-hover:text-[#D4A088] transition-colors cursor-pointer">
                View full case
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {projects.map((project, index) => (
                <Link
                  key={index}
                  to={project.caseStudyLink}
                  className="flex-[0_0_90%] min-w-0 group bg-white dark:bg-[#1A1A18] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-5 hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300"
                >
                  {/* Image */}
                  {project.image ? (
                    <div className="relative w-full h-[140px] rounded-xl overflow-hidden mb-4 bg-[#F4F4F5] dark:bg-[#0C0C0B]">
                      <img
                        src={cloudinaryImage(project.image, 'c_limit,w_480,f_auto,q_auto:eco')}
                        alt={project.name}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        width="640"
                        height="360"
                        loading="lazy"
                        decoding="async"
                        srcSet={cloudinarySrcSet(project.image, [320, 480, 640], 'c_limit,f_auto,q_auto:eco')}
                        sizes="90vw"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-[140px] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-[#F7E1D8] to-[#F4F4F5] dark:from-[#1A1A18] dark:to-[#0C0C0B] flex items-center justify-center">
                      <span className="text-[#52525B] dark:text-[#52525B] text-xs font-medium">Coming soon</span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                      {project.name}
                    </h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F7E1D8] dark:bg-[#2A1F1A] text-[11px] font-semibold text-[#18181B] dark:text-[#F7C1AA] whitespace-nowrap">
                      {project.scoreBefore} → {project.scoreAfter}
                    </span>
                  </div>

                  <p className="text-xs text-[#52525B] dark:text-[#71717A] mb-2 line-clamp-1">
                    {project.description}
                  </p>

                  <p className="text-xs leading-5 text-[#3F3F46] dark:text-[#A1A1AA] mb-3 line-clamp-2">
                    {project.note}
                  </p>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#18181B] dark:text-[#FAFAFA] group-hover:text-[#D4A088] transition-colors cursor-pointer">
                    View case
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous project"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] dark:border-[#27272A] hover:bg-[#F4F4F5] dark:hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-[#18181B] dark:text-[#FAFAFA]" aria-hidden="true" />
            </button>
            <div className="flex gap-1">
              {projects.map((_, index) => (
                <div
                  key={index}
                  className="w-1.5 h-1.5 rounded-full bg-[#E4E4E7] dark:bg-[#27272A]"
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next project"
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
