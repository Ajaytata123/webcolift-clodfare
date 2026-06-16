import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-[#F4F4F5] dark:bg-[#0C0C0B] flex items-center lg:py-16 py-12 overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-[6%] flex flex-col lg:flex-row items-center gap-6 lg:gap-16 pt-6">

        {/* Left Column - Content */}
        <div className="relative z-10 flex-shrink-0 w-full lg:w-[48%] order-1">
          {/* Eyebrow pill */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#71717A] bg-white dark:bg-[#1A1A1A] mb-8">
            <span className="text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA] tracking-[0.08em] uppercase">
              Website CRO &amp; Performance
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-serif-display text-[44px] lg:text-[54px] xl:text-[62px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Your site loads slower than your customers wait.
          </h1>

          {/* Body */}
          <p className="text-base leading-7 text-[#3F3F46] dark:text-[#A1A1AA] max-w-[420px] mb-10">
            We audit your website, find exactly where visitors drop off, and implement the fixes.
            Most clients recover 15–30% more revenue from their existing traffic.
          </p>

          {/* CTAs */}
          <div className="flex flex-row items-center gap-2 sm:gap-4 justify-start sm:justify-start flex-wrap sm:flex-nowrap">
            <button
              onClick={scrollToBooking}
              className="inline-flex items-center justify-center gap-1 bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-[11px] sm:text-base font-medium px-3 sm:px-7 py-2 sm:py-3.5 rounded-xl sm:rounded-2xl hover:scale-[1.02] transition-transform duration-300 whitespace-nowrap"
            >
              Book Audit
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-1 text-[#3F3F46] dark:text-[#A1A1AA] text-[11px] sm:text-base font-medium hover:text-[#18181B] dark:hover:text-[#FAFAFA] transition-colors group whitespace-nowrap"
            >
              Recent Work
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Column - Floating mockup card */}
        <div className="flex lg:flex-1 items-center justify-center w-full lg:w-auto order-2">
          {/* Mobile version */}
          <div className="relative isolate w-full max-w-[100%] sm:max-w-[360px] block lg:hidden">
            <div className="absolute inset-0 -z-10 rounded-[32px] bg-[radial-gradient(circle_at_50%_30%,rgba(39,99,235,0.14),transparent_60%)] blur-2xl opacity-90" />

            <div className="relative rounded-[28px] overflow-hidden shadow-[0_36px_90px_rgba(0,0,0,0.18)] border border-white/70 dark:border-white/10 bg-white">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#F0F0F0] dark:bg-[#1A1A1A] border-b border-black/10">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                <div className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
                <div className="mx-4 bg-white dark:bg-[#2A2A2A] rounded-md px-3 py-1 text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                  pagespeed.web.dev
                </div>
              </div>
              <img
                src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1280,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg"
                alt="WebColift PageSpeed results"
                className="w-full h-auto block max-h-[280px] object-cover"
                width="1280"
                height="853"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_640,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 640w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_960,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 960w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1280,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 1280w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1600,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 1600w"
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 640px, 1280px"
              />
            </div>
          </div>

          {/* Desktop version */}
          <div className="relative isolate hidden lg:block w-full max-w-[560px]">
            <div className="absolute inset-0 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_50%_30%,rgba(39,99,235,0.12),transparent_62%)] blur-2xl opacity-90" />
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_36px_90px_rgba(0,0,0,0.20)] border border-white/70 dark:border-white/10 bg-white">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#F0F0F0] dark:bg-[#1A1A1A] border-b border-black/10">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="mx-4 bg-white dark:bg-[#2A2A2A] rounded-md px-3 py-1 text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                  pagespeed.web.dev
                </div>
              </div>
              <img
                src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1600,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg"
                alt="WebColift PageSpeed results"
                className="w-full h-auto block object-cover"
                width="1600"
                height="1067"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_960,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 960w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1280,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 1280w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1600,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 1600w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1920,f_auto,q_auto:best/v1781499474/Webcolift_Hero_image_al7k3j.jpg 1920w"
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 640px, 560px"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
