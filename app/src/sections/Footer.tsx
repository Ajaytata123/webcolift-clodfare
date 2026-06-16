import { Link } from 'react-router-dom';
import { BRAND_LOGO, cloudinaryImage, cloudinarySrcSet } from '../lib/cloudinary';
const logoSrc = cloudinaryImage(BRAND_LOGO, 'c_fit,w_48,f_auto,q_auto:eco');
const logoSrcSet = cloudinarySrcSet(BRAND_LOGO, [24, 48, 72, 96], 'c_fit,f_auto,q_auto:eco');

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] dark:bg-[#0A0A0A] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logoSrc}
                srcSet={logoSrcSet}
                sizes="24px"
                alt="WebColift logo"
                className="h-6 w-6 object-contain flex-shrink-0 opacity-95"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <span className="text-lg font-bold text-[#FAFAFA]">
                <span className="font-black">W</span>eb
                <span className="text-[#2563EB] dark:text-[#60A5FA] font-black">C</span>olift
              </span>
            </div>

            <p className="text-sm leading-6 text-[#A1A1AA]">
              Website performance and conversion optimization for businesses that want more from their existing traffic.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold text-[#A1A1AA] tracking-[0.08em] uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {['Performance Audit', 'Speed Optimization', 'CRO & Analytics', 'Web Design', 'SEO Fixes', 'CMS Integration'].map(
                (item) => (
                  <li key={item}>
                    <span className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold text-[#A1A1AA] tracking-[0.08em] uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', id: '' },
                { label: 'Portfolio', id: 'work' },
                { label: 'About', id: 'approach' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Contact', id: 'booking' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() =>
                      item.id ? scrollToSection(item.id) : window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                    className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold text-[#A1A1AA] tracking-[0.08em] uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/916302767285"
                  className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: +91 63027 67285
                </a>
              </li>
              <li>
                <a
                  href="mailto:hi@webcolift.com"
                  className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  hi@webcolift.com
                </a>
              </li>
              <li className="text-sm text-[#A1A1AA]">
                WebCoLift
                <br />
                Medipally, Pannala Enclave
                <br />
                Peerzadiguda - 500039
                <br />
                Uppal, Hyderabad
              </li>
              <li>
                <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#A1A1AA]">
                  Google Maps link coming soon
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#A1A1AA]">&copy; 2026 webColift. Built for performance.</p>
          <div className="flex items-center gap-4 text-xs text-[#A1A1AA]">
            <Link to="/privacy-policy" className="hover:text-[#FAFAFA] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FAFAFA] transition-colors">
              Terms
            </Link>
            <Link to="/cookies" className="hover:text-[#FAFAFA] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
