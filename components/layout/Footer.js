import { footerLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto max-w-page page-x py-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="text-h3 font-bold text-ink">原價屋&nbsp;&nbsp;COOLPC</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-2 pt-[6px] text-body text-ink-muted">
            {footerLinks.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-caption text-ink-muted">
          © COOLPC&nbsp;&nbsp;概念設計・價格、庫存與相容性結果皆為示意，實際以門市確認為準。
        </p>
      </div>
    </footer>
  );
}
