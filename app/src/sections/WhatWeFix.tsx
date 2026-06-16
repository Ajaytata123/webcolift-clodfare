import { Check } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

const problems = [
  {
    title: 'Slow load time',
    description:
      'Every extra second costs you 7% of conversions. At 5 seconds, a third of visitors are already gone.',
  },
  {
    title: 'Broken checkout flow',
    description:
      '68% of carts are abandoned - most from unclear buttons and mobile layout problems no one audited.',
  },
  {
    title: 'No conversion signals',
    description:
      'Traffic without trust converts at under 1%. The right layout and CTAs push that to 3-5% on the same visitors.',
  },
];

export default function WhatWeFix() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mobilePlay, setMobilePlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="problems"
      className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-[100px] lg:py-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-16 reveal">
          Three silent killers in every slow website.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="reveal">
            <div className="lg:hidden">
              {!mobilePlay ? (
                <button
                  type="button"
                  onClick={() => setMobilePlay(true)}
                  className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] bg-black"
                  aria-label="Play performance workflow video"
                >
                  <img
                    src="https://res.cloudinary.com/dvqdk3dqt/_applet_/video_service/elements/upload/V2ViQ29saWZ0X3ZpZGVvX2l2eHRkcQ==/poster?tx=c_limit,w_600&_s=vp"
                    alt="Performance workflow video poster"
                    className="w-full h-auto block"
                    width="600"
                    height="338"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/90 text-[#18181B] shadow-lg">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 translate-x-[1px]"
                        aria-hidden="true"
                      >
                        <path d="M8 5l11 7-11 7z" fill="currentColor" />
                      </svg>
                    </span>
                  </span>
                </button>
              ) : (
                <video
                  ref={videoRef}
                  className="w-full h-auto rounded-2xl shadow-xl"
                  style={{ objectFit: 'cover' }}
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-label="Short motion preview of a website performance improvement workflow"
                  poster="https://res.cloudinary.com/dvqdk3dqt/_applet_/video_service/elements/upload/V2ViQ29saWZ0X3ZpZGVvX2l2eHRkcQ==/poster?tx=c_limit,w_600&_s=vp"
                >
                  <source
                    src="https://res.cloudinary.com/dvqdk3dqt/video/upload/f_auto:video,q_auto/WebColift_video_ivxtdq?_s=vp"
                    type="video/mp4"
                  />
                  <track
                    kind="captions"
                    srcLang="en"
                    label="English"
                    src="/captions/what-we-fix.vtt"
                    default
                  />
                </video>
              )}
            </div>

            <div className="hidden lg:block">
              <video
                ref={videoRef}
                className="w-full h-auto rounded-2xl shadow-xl"
                style={{ objectFit: 'cover' }}
                preload="none"
                muted
                playsInline
                loop
                aria-label="Short motion preview of a website performance improvement workflow"
                poster="https://res.cloudinary.com/dvqdk3dqt/_applet_/video_service/elements/upload/V2ViQ29saWZ0X3ZpZGVvX2l2eHRkcQ==/poster?tx=c_limit,w_600&_s=vp"
              >
                <source
                  src="https://res.cloudinary.com/dvqdk3dqt/video/upload/f_auto:video,q_auto/WebColift_video_ivxtdq?_s=vp"
                  type="video/mp4"
                />
                <track
                  kind="captions"
                  srcLang="en"
                  label="English"
                  src="/captions/what-we-fix.vtt"
                  default
                />
              </video>
            </div>
          </div>

          <div className="space-y-8">
            {problems.map((problem, index) => (
              <div key={index} className="flex gap-4 reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F7C1AA] flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-[#18181B]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
                    {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
