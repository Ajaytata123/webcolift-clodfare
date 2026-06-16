import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, ChevronRight } from 'lucide-react';
import { BRAND_LOGO, cloudinaryImage, cloudinarySrcSet } from '../lib/cloudinary';

interface NavigationProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const logoSrc = cloudinaryImage(BRAND_LOGO, 'c_fit,w_48,f_auto,q_auto:eco');
const logoSrcSet = cloudinarySrcSet(BRAND_LOGO, [24, 48, 72, 96], 'c_fit,f_auto,q_auto:eco');

const servicesMenu = {
  col1: {
    title: 'SITE REPAIRS',
    items: [
      { label: 'Performance Audit', desc: 'Identify and fix key issues' },
      { label: 'Core Web Vitals', desc: 'LCP, CLS, INP optimization' },
      { label: 'Image Optimization', desc: 'Compress, resize, WebP conversion' },
      { label: 'Cache & Render Fixes', desc: 'Eliminate blocking resources' },
    ],
  },
  col2: {
    title: 'WEB SOLUTIONS',
    items: [
      { label: 'Custom Web Design', desc: 'New site built from scratch' },
      { label: 'CMS Integration', desc: 'Sanity, Strapi, WordPress' },
      { label: 'Analytics Setup', desc: 'GA4 + Microsoft Clarity' },
      { label: 'SEO Structure', desc: 'Rankings and visibility' },
    ],
  },
  col3: {
    title: 'SUPPORT',
    items: [
      { label: 'Ongoing Care', desc: 'Regular updates and backups' },
      { label: 'Consulting', desc: 'Expert advice for your site' },
      { label: 'Migration', desc: 'Seamless platform transitions' },
      { label: 'Training', desc: 'Documentation and walkthrough' },
    ],
  },
};

export default function Navigation({ isDark, toggleTheme }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);


  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-[#0C0C0B]/80 backdrop-blur-xl border-b border-[rgba(26,26,24,0.08)] dark:border-[rgba(237,236,232,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[6%] flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity py-2 focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB] rounded"
          >
            <img
              src={logoSrc}
              srcSet={logoSrcSet}
              sizes="24px"
              alt="WebColift logo"
              className="h-6 w-6 object-contain flex-shrink-0 opacity-95"
              width="24"
              height="24"
              loading="eager"
              decoding="async"
            />
            
            {/* Logo Text */}
            <div className="flex flex-col justify-center leading-none">
              <span className="text-xl font-bold text-[#18181B] dark:text-[#FAFAFA]">
                <span className="font-black">W</span>eb<span className="text-[#2563EB] dark:text-[#60A5FA] font-black">C</span>olift
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 h-16">
            <Link
              to="/#home"
              className="text-sm font-medium text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-white transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB] rounded px-2 py-1"
            >
              Home
            </Link>

            {/* Services with Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                onClick={() => window.location.pathname !== '/services' && (window.location.href = '/services')}
                aria-label="Services menu"
                aria-expanded={megaOpen}
                className="text-sm font-medium text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-white transition-colors flex items-center gap-1 focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB] rounded px-2 py-1"
              >
                Services
              </button>

              {/* Mega Menu Dropdown */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 z-50 ${
                  megaOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="bg-[#1A1A1A] rounded-2xl shadow-2xl p-8 w-[900px] max-w-[calc(100vw-2rem)]">
                  <div className="grid grid-cols-4 gap-8">
                    {/* Column 1 */}
                    <div>
                      <div className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
                        {servicesMenu.col1.title}
                      </div>
                      <ul className="space-y-3">
                        {servicesMenu.col1.items.map((item) => (
                          <li key={item.label}>
                            <span className="text-sm font-medium text-[#FAFAFA] hover:text-[#F7C1AA] transition-colors cursor-pointer block">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#A1A1AA]">{item.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 2 */}
                    <div>
                      <div className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
                        {servicesMenu.col2.title}
                      </div>
                      <ul className="space-y-3">
                        {servicesMenu.col2.items.map((item) => (
                          <li key={item.label}>
                            <span className="text-sm font-medium text-[#FAFAFA] hover:text-[#F7C1AA] transition-colors cursor-pointer block">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#A1A1AA]">{item.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 3 */}
                    <div>
                      <div className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
                        {servicesMenu.col3.title}
                      </div>
                      <ul className="space-y-3">
                        {servicesMenu.col3.items.map((item) => (
                          <li key={item.label}>
                            <span className="text-sm font-medium text-[#FAFAFA] hover:text-[#F7C1AA] transition-colors cursor-pointer block">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#A1A1AA]">{item.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Card */}
                    <div className="bg-[#FAFAFA] rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <div className="text-base font-semibold text-[#18181B] mb-2">
                          All Services
                        </div>
                        <p className="text-sm text-[#A1A1AA] mb-4">
                          View complete service offerings and pricing.
                        </p>
                      </div>
                      <Link
                        to="/services"
                        className="bg-[#18181B] text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-[#333] transition-colors flex items-center gap-2 w-fit"
                      >
                        View Services <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/portfolio"
              className="text-sm font-medium text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-white transition-colors"
            >
              Portfolio
            </Link>
            <Link
              to="/#pricing"
              className="text-sm font-medium text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-[#3F3F46] dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-white transition-colors"
            >
              About
            </Link>

            {/* CTA */}
            <Link
              to="/#booking"
              className="bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-sm font-medium px-5 py-2 rounded-full hover:scale-[1.02] transition-transform"
            >
              Let's Cook
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[rgba(0,0,0,0.05)] dark:hover:bg-[rgba(255,255,255,0.05)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB]"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px] text-[#FAFAFA]" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-[#18181B]" />
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[rgba(0,0,0,0.05)] dark:hover:bg-[rgba(255,255,255,0.05)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB]"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px] text-[#FAFAFA]" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-[#18181B]" />
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB]"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-6 h-6 text-[#18181B] dark:text-[#FAFAFA]" />
              ) : (
                <Menu className="w-6 h-6 text-[#18181B] dark:text-[#FAFAFA]" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        role="navigation"
        aria-label="Mobile navigation menu"
        className={`fixed inset-0 z-40 bg-white dark:bg-[#0C0C0B] transition-transform duration-300 md:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-20 px-6 flex flex-col gap-6">
          <Link
            to="/"
            className="text-lg font-medium text-[#18181B] dark:text-[#FAFAFA] text-left"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/portfolio"
            className="text-lg font-medium text-[#18181B] dark:text-[#FAFAFA] text-left"
            onClick={() => setMenuOpen(false)}
          >
            Portfolio
          </Link>
          <Link
            to="/services"
            className="text-lg font-medium text-[#18181B] dark:text-[#FAFAFA] text-left"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/about"
            className="text-lg font-medium text-[#18181B] dark:text-[#FAFAFA] text-left"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/#pricing"
            className="text-lg font-medium text-[#18181B] dark:text-[#FAFAFA] text-left"
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </Link>
          <Link
            to="/#booking"
            className="mt-4 bg-[#18181B] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#18181B] text-base font-medium px-6 py-3 rounded-full w-fit"
            onClick={() => setMenuOpen(false)}
          >
            Let's Cook
          </Link>
        </div>
      </div>
    </>
  );
}
