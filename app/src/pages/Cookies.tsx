import PageLayout from '../components/PageLayout';

export default function Cookies() {
  return (
    <PageLayout>
      <section className="bg-white dark:bg-[#141412] min-h-screen pt-32 pb-20">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Cookie Policy
          </h1>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-6">
            We use cookies and similar technologies to support analytics, site functionality, and a smoother user experience.
          </p>
          <div className="space-y-4 text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
            <p>Essential cookies help the site function correctly.</p>
            <p>Analytics cookies help us understand how visitors use the site so we can improve it.</p>
            <p>You can manage cookies through your browser settings at any time.</p>
            <p>If you prefer, we can add a consent banner later when you’re ready.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
