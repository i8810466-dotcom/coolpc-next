import Stepper from '@/components/layout/Stepper';

/** 流程頁共用頁首：麵包屑 + 標題 + 說明 + 4 步驟進度（小螢幕時步驟移到下方） */
export default function PageHeader({ breadcrumb, title, subtitle, currentStep }) {
  return (
    <section className="mx-auto flex max-w-page flex-col gap-6 page-x pb-4 pt-5 lg:min-h-[180px] lg:flex-row lg:items-start lg:justify-between">
      <div>
        <p className="text-caption text-ink-muted">{breadcrumb}</p>
        <h1 className="mt-4 text-balance text-h1 font-bold text-ink">{title}</h1>
        <p className="mt-4 text-body text-ink-muted lg:mt-5">{subtitle}</p>
      </div>
      <Stepper currentStep={currentStep} />
    </section>
  );
}
