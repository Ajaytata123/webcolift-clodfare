const tickerItems = [
  'Core Web Vitals Certified',
  '60 -> 99 PageSpeed',
  'Speed Optimization',
  'Lazy Image Loading',
  'Mobile-First Builds',
  'CRO Tracking',
  'Google Analytics 4',
  'Heatmap Audits',
  'SEO Fixes',
  'WordPress Experts',
  'Cloudflare CDN',
  'Schema Markup',
];

export default function TrustBanner() {
  return (
    <section className="bg-[#1A1A1A] py-6 overflow-hidden">
      <div className="relative flex overflow-hidden mb-3">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center mx-4">
              <span className="text-[13px] font-medium text-white/90 tracking-wide">
                {item}
              </span>
              <span className="ml-4 text-white/50">|</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex whitespace-nowrap" aria-hidden="true">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center mx-4">
              <span className="text-[13px] font-medium text-white/90 tracking-wide">
                {item}
              </span>
              <span className="ml-4 text-white/50">|</span>
            </span>
          ))}
        </div>
      </div>

      <p className="text-center text-[13px] text-white/70">
        Trusted by{' '}
        <span className="text-white/80">CDS Digital Solutions</span>
        {' | '}
        <span className="text-white/80">Panakeia Clinical Services</span>
        {' | '}
        <span className="text-white/80">Rajanna Agri Farms</span>
        {' | '}
        <span className="text-white/80">HomelyRent.in</span>
      </p>
    </section>
  );
}
