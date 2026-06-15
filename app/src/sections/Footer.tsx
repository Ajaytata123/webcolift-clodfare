export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] dark:bg-[#0A0A0A] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Column 1 - Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
           <div className="flex items-center gap-2 mb-4">
  <img src="/images/Logo-webcolift.png" alt="webColift" className="h-6 w-auto" />
  <span className="text-lg font-bold text-[#FAFAFA]">
    <span className="font-black">W</span>eb
    <span className="text-[#2563EB] dark:text-[#60A5FA] font-black">C</span>olift
  </span>
</div>

            <p className="text-sm leading-6 text-[#71717A]">
              Website performance and conversion optimization for businesses that want more from
              their existing traffic.
            </p>
          </div>

          {/* Column 2 - Services */}
          <div>
            <h4 className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
              Services
            </h4>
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

          {/* Column 3 - Navigation */}
          <div>
            <h4 className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
              Navigation
            </h4>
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

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-[11px] font-semibold text-[#71717A] tracking-[0.08em] uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:hi@webcolift.com"
                  className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  hi@webcolift.com
                </a>
              </li>
              <li className="text-sm text-[#A1A1AA]">Hyderabad, India</li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#71717A]">
            Copyright © 2026 webColift ·{' '}
            <span className="hover:text-[#FAFAFA] transition-colors cursor-pointer">
              Privacy Policy
            </span>{' '}
            · Built for performance
          </p>
        </div>
      </div>
    </footer>
  );
}
