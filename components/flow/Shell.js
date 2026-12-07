import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PageHeader from '@/components/layout/PageHeader';

/** 流程頁共用外框；step 有值時顯示 5 步驟進度 */
export default function Shell({ breadcrumb, title, subtitle, step, children }) {
  return (
    <>
      <Navigation active="電腦估價" />
      <main>
        {step ? (
          <PageHeader breadcrumb={breadcrumb} title={title} subtitle={subtitle} currentStep={step} />
        ) : (
          <section className="mx-auto max-w-page page-x pb-4 pt-5">
            <p className="text-caption text-ink-muted">{breadcrumb}</p>
            <h1 className="mt-4 text-balance text-h1 font-bold text-ink">{title}</h1>
            <p className="mt-4 text-body text-ink-muted">{subtitle}</p>
          </section>
        )}
        <section className="mx-auto max-w-page page-x pb-12 pt-4">{children}</section>
      </main>
      <Footer />
    </>
  );
}
