import PageLayout from '../components/PageLayout';

export default function PrivacyPolicy() {
  return (
    <PageLayout>
      <section className="bg-white dark:bg-[#141412] min-h-screen pt-32 pb-20">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-6">
            We only collect the information needed to respond to your inquiry, schedule calls, and improve the site experience.
          </p>
          <div className="space-y-4 text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
            <p>Information you submit through the booking form may include your name, email, company, website, and project details.</p>
            <p>We use that information to reply to you, prepare an audit, and manage communication.</p>
            <p>We do not sell your personal data. Third-party tools may process data for analytics, scheduling, hosting, or form delivery.</p>
            <p>If you want data removed, email hi@webcolift.com and we will handle the request promptly.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
