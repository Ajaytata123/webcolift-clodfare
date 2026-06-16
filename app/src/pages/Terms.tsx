import PageLayout from '../components/PageLayout';

export default function Terms() {
  return (
    <PageLayout>
      <section className="bg-white dark:bg-[#141412] min-h-screen pt-32 pb-20">
        <div className="max-w-[900px] mx-auto px-[6%]">
          <h1 className="font-serif-display text-[48px] lg:text-[64px] font-normal leading-[1.05] tracking-[-1px] text-[#18181B] dark:text-[#FAFAFA] mb-6">
            Terms and Conditions
          </h1>
          <p className="text-lg text-[#3F3F46] dark:text-[#A1A1AA] mb-6">
            These terms cover use of the webColift site and the services we provide.
          </p>
          <div className="space-y-4 text-[15px] leading-7 text-[#3F3F46] dark:text-[#A1A1AA]">
            <p>All project quotes are estimates until the scope is confirmed in writing.</p>
            <p>We work on a best-effort basis to improve performance, accessibility, SEO, and conversion outcomes.</p>
            <p>Client assets, credentials, and approvals are the client’s responsibility unless otherwise agreed.</p>
            <p>We may update these terms as the business evolves; the current version is always the one on this site.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
