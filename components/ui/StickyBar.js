import Button from '@/components/ui/Button';

/**
 * 手機／平板（lg 以下）固定在畫面底部的總價 + 主要動作列。
 * 同時渲染一塊等高的空白，避免擋住頁尾內容；並避開 iPhone 底部安全區域。
 */
export default function StickyBar({ label, value, actionLabel, actionHref }) {
  return (
    <div className="lg:hidden">
      <div aria-hidden className="h-[88px]" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div className="min-w-0">
            <p className="text-caption text-ink-muted">{label}</p>
            <p className="truncate text-h3 font-bold leading-tight text-ink">{value}</p>
          </div>
          <Button href={actionHref} size="sm" className="shrink-0 whitespace-nowrap">
            {actionLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
