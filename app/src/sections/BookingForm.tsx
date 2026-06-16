import { useState } from 'react';
import { Send } from 'lucide-react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    website: '',
    problem: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', company: '', email: '', website: '', problem: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="booking" className="bg-[#F4F4F5] dark:bg-[#0C0C0B] py-[100px] lg:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[6%]">
        <h2 className="font-serif-display text-[42px] lg:text-[56px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-8">
          Let&apos;s Cook.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-6">
            <p className="text-[16px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA] max-w-[420px]">
              Tell me about your goals. I&apos;ll take a look at your site and come back with a real plan — no automated reports, no templates.
            </p>

            {/* Founder Card */}
            <div className="flex items-center gap-4 bg-white dark:bg-[#1A1A18] rounded-2xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] p-5 w-fit">
              <div>
                <img
                  alt="Ajay - Founder"
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                  width="80"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_256,f_auto,q_auto/v1781498136/Ajay_Founder._bf1bs9.jpg"
                  srcSet="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_128,f_auto,q_auto/v1781498136/Ajay_Founder._bf1bs9.jpg 128w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_256,f_auto,q_auto/v1781498136/Ajay_Founder._bf1bs9.jpg 256w, https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_512,f_auto,q_auto/v1781498136/Ajay_Founder._bf1bs9.jpg 512w"
                  sizes="(min-width: 256px) 256px, 100vw"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[15px] font-semibold text-[#18181B] dark:text-[#FAFAFA]">Ajay</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#52525B] dark:text-[#A1A1AA] mb-1">Founder</p>
                <a
                  href="mailto:hi@webcolift.com"
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-[#18181B] dark:text-[#FAFAFA] hover:text-[#F7C1AA] dark:hover:text-[#F7C1AA] transition-colors duration-300 w-fit"
                >
                  hi@webcolift.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] dark:from-[#18181B] dark:to-[#0F0F0F] rounded-[20px] p-6 lg:p-10 shadow-xl border border-[rgba(255,255,255,0.05)]">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#22C55E]/20 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-[#22C55E]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#FAFAFA] mb-2">Message sent!</h3>
                  <p className="text-sm text-[#71717A]">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#A1A1AA] mb-2">
                      Name
                    </span>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      className="w-full bg-transparent border-b-2 border-[rgba(255,255,255,0.15)] text-[#FAFAFA] text-[15px] py-3 px-0 placeholder:text-[#71717A] focus:outline-none focus:border-b-2 focus:border-[#F7C1AA] transition-colors duration-300"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#A1A1AA] mb-2">
                      Company Name
                    </span>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      autoComplete="organization"
                      className="w-full bg-transparent border-b-2 border-[rgba(255,255,255,0.15)] text-[#FAFAFA] text-[15px] py-3 px-0 placeholder:text-[#71717A] focus:outline-none focus:border-b-2 focus:border-[#F7C1AA] transition-colors duration-300"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#A1A1AA] mb-2">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      className="w-full bg-transparent border-b-2 border-[rgba(255,255,255,0.15)] text-[#FAFAFA] text-[15px] py-3 px-0 placeholder:text-[#71717A] focus:outline-none focus:border-b-2 focus:border-[#F7C1AA] transition-colors duration-300"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#A1A1AA] mb-2">
                      Website URL
                    </span>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      autoComplete="url"
                      className="w-full bg-transparent border-b-2 border-[rgba(255,255,255,0.15)] text-[#FAFAFA] text-[15px] py-3 px-0 placeholder:text-[#71717A] focus:outline-none focus:border-b-2 focus:border-[#F7C1AA] transition-colors duration-300"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#A1A1AA] mb-2">
                      What's the problem?
                    </span>
                    <textarea
                      rows={4}
                      required
                      name="problem"
                      value={formData.problem}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b-2 border-[rgba(255,255,255,0.15)] text-[#FAFAFA] text-[15px] py-3 px-0 placeholder:text-[#71717A] focus:outline-none focus:border-b-2 focus:border-[#F7C1AA] transition-colors duration-300 resize-none"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full bg-[#FAFAFA] text-[#18181B] text-base font-semibold py-4 rounded-[16px] hover:bg-[#F7C1AA] transition-all duration-300 flex items-center justify-center gap-2 mt-8 hover:shadow-xl hover:scale-[1.01]"
                  >
                    Send it
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
