const testimonials = [
  {
    quote:
      'WebColift took our site from a 45 PageSpeed score to 95. The difference in bounce rate was immediate — we saw a 22% improvement in the first month alone.',
    name: 'Sathish',
    company: 'CEO, CDS Digital Solutions',
  },
  {
    quote:
      'Finally, a team that understands both the technical side and the business side. Our conversion rate doubled after they restructured our product pages.',
    name: 'Shiva Krishna',
    company: 'Founder, Panakeia Clinical Services',
  },
  {
    quote:
      'They built us a site that actually brings in customers. The local SEO work has been incredible — we get inquiries from villages we never reached before.',
    name: 'Raj Kumar',
    company: 'Rajanna Agri Farms',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-[80px] lg:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <h2 className="font-serif-display text-[36px] sm:text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-12 lg:mb-16 reveal">
          Client love.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#141412] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-6 sm:p-8 reveal hover:border-[#F7C1AA] dark:hover:border-[#F7C1AA] transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 text-[#F7C1AA] text-lg">★★★★★</div>
              <p className="text-[15px] sm:text-[17px] leading-6 sm:leading-7 italic text-[#18181B] dark:text-[#FAFAFA] mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                  {t.name}
                </p>
                <p className="text-[13px] text-[#52525B] dark:text-[#A1A1AA]">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
