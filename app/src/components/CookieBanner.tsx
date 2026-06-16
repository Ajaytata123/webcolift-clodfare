import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { RefObject } from 'react';

const COOKIE_KEY = 'webcolift-cookie-consent';

interface CookieBannerProps {
  triggerRef?: RefObject<HTMLDivElement | null>;
  autoDismissMs?: number;
}

export default function CookieBanner({ triggerRef, autoDismissMs = 10000 }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const dismissedRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);
    if (saved === 'accepted' || saved === 'essential') return;

    if (!triggerRef?.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (dismissedRef.current) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(triggerRef.current);

    return () => observer.disconnect();
  }, [triggerRef]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      dismissedRef.current = true;
      setVisible(false);
    }, autoDismissMs);
    return () => window.clearTimeout(timer);
  }, [visible, autoDismissMs]);

  const setConsent = (value: 'accepted' | 'essential') => {
    dismissedRef.current = true;
    localStorage.setItem(COOKIE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] flex justify-center">
      <div className="w-full max-w-[840px] rounded-2xl border border-[rgba(0,0,0,0.08)] dark:border-[rgba(255,255,255,0.08)] bg-white/95 dark:bg-[#111111]/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[540px]">
            <p className="text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA] mb-1">
              We use cookies to keep the site fast and useful.
            </p>
              <p className="text-[13px] leading-6 text-[#52525B] dark:text-[#A1A1AA]">
                Essential cookies help the site function. Analytics cookies help us improve pages and measure performance.
              <Link to="/cookies" className="ml-1 underline underline-offset-2 hover:text-[#18181B] dark:hover:text-[#FAFAFA]">
                Cookie policy
              </Link>
            </p>
          </div>

          <div className="flex items-center gap-2 sm:shrink-0">
            <button
              type="button"
              onClick={() => setConsent('essential')}
              className="rounded-full border border-[#D4D4D8] dark:border-[#27272A] px-4 py-2 text-sm font-medium text-[#18181B] dark:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-[#1A1A1A] transition-colors"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => setConsent('accepted')}
              className="rounded-full bg-[#18181B] px-4 py-2 text-sm font-medium text-[#FAFAFA] hover:bg-[#333] transition-colors"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
