import Link from 'next/link';
import Button from '@/components/ui/Button';
import { navLinks } from '@/lib/data';
import CartLink from '@/components/layout/CartLink';

/**
 * theme="dark"  → 首頁（深色 Hero 上方）
 * theme="light" → 其他頁面
 * lg 以上：橫向選單；lg 以下：用 <details> 做的漢堡選單（不需要 JS）
 */
export default function Navigation({ theme = 'light', active, ctaLabel = '我的配置  ·  8', ctaHref = '/builder' }) {
  const dark = theme === 'dark';

  const linkColor = (isActive) =>
    isActive
      ? dark
        ? 'font-bold text-night-text'
        : 'font-bold text-brand'
      : dark
        ? 'text-night-strong'
        : 'text-ink';

  return (
    <header className={`relative ${dark ? 'bg-night-base' : 'bg-surface'}`}>
      <div className="mx-auto flex h-20 max-w-page items-center gap-4 page-x">
        <Link href="/" className="flex items-baseline gap-3">
          <span className={`text-h3 font-bold ${dark ? 'text-night-text' : 'text-ink'}`}>原價屋</span>
          <span className="text-body font-bold text-brand">COOLPC</span>
        </Link>

        <nav className="hidden flex-1 gap-10 lg:ml-[40px] lg:flex xl:ml-[166px]">
          {navLinks.map((l) =>
            l.href === '/cart' ? (
              <CartLink key={l.label} className={`text-body ${linkColor(l.label === active)}`} />
            ) : (
              <Link key={l.label} href={l.href} className={`whitespace-nowrap text-body xl:w-[120px] ${linkColor(l.label === active)}`}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Button href={ctaHref} size="sm" className="whitespace-nowrap sm:h-12 sm:w-[180px]">
            {ctaLabel}
          </Button>

          <details className="group lg:hidden">
            <summary
              className={`flex size-11 cursor-pointer list-none items-center justify-center rounded-button border text-h3 [&::-webkit-details-marker]:hidden ${
                dark ? 'border-night-line text-night-text' : 'border-line-strong text-ink'
              }`}
              aria-label="開啟選單"
            >
              <span className="group-open:hidden">☰</span>
              <span className="hidden group-open:inline">✕</span>
            </summary>
            <nav
              className={`absolute inset-x-0 top-20 z-20 flex flex-col border-t page-x py-2 shadow-lg ${
                dark ? 'border-night-line bg-night-base' : 'border-line bg-surface'
              }`}
            >
              {navLinks.map((l) =>
                l.href === '/cart' ? (
                  <CartLink key={l.label} className={`py-3 text-body ${linkColor(l.label === active)}`} />
                ) : (
                  <Link key={l.label} href={l.href} className={`py-3 text-body ${linkColor(l.label === active)}`}>
                    {l.label}
                  </Link>
                ),
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
