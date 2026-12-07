'use client';
import { useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import GpuCard from '@/components/gpu/GpuCard';
import { gpuCards, buildLimits, isCompatible, num } from '@/lib/data';

// 流程圖「圖3：單一零件挑選頁」：預設開啟只顯示相容零件 → 調整篩選 →
// 重新過濾排序 → 有結果就顯示新列表，沒有就提示查無符合條件的零件。
const uniq = (a) => [...new Set(a)];

function Check({ label, on, onChange }) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-body text-ink">
      <input type="checkbox" checked={on} onChange={onChange} className="size-5 accent-[var(--color-brand-primary)]" />
      {label}
    </label>
  );
}

function Group({ title, children }) {
  return (
    <div className="mt-7 lg:mt-10">
      <h3 className="text-body font-bold text-ink">{title}</h3>
      <div className="mt-3 lg:mt-4">{children}</div>
    </div>
  );
}

export default function GpuBrowser() {
  const [compatOnly, setCompatOnly] = useState(true); // 流程圖：預設開啟
  const [q, setQ] = useState('');
  const [brands, setBrands] = useState([]);
  const [chips, setChips] = useState([]);
  const [mems, setMems] = useState([]);
  const [sort, setSort] = useState('recommended');

  const allBrands = uniq(gpuCards.map((c) => c.brand.split(' ')[0]));
  const allChips = uniq(gpuCards.map((c) => c.chip));
  const allMems = uniq(gpuCards.map((c) => c.memory));

  const toggle = (list, set) => (v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const list = useMemo(() => {
    let r = gpuCards.filter((c) => {
      if (compatOnly && !isCompatible(c)) return false;
      if (brands.length && !brands.includes(c.brand.split(' ')[0])) return false;
      if (chips.length && !chips.includes(c.chip)) return false;
      if (mems.length && !mems.includes(c.memory)) return false;
      if (q.trim() && !(c.brand + ' ' + c.model + ' ' + c.spec).toLowerCase().includes(q.trim().toLowerCase())) return false;
      return true;
    });
    if (sort === 'priceAsc') r = [...r].sort((a, b) => num(a.price) - num(b.price));
    if (sort === 'priceDesc') r = [...r].sort((a, b) => num(b.price) - num(a.price));
    return r;
  }, [compatOnly, q, brands, chips, mems, sort]);

  const panel = (
    <>
      <button
        type="button"
        onClick={() => setCompatOnly(!compatOnly)}
        className={`w-full rounded-button p-3 text-left lg:-mx-2 ${compatOnly ? 'bg-brand-subtle' : 'bg-page'}`}
      >
        <p className={`text-body font-bold ${compatOnly ? 'text-brand' : 'text-ink-muted'}`}>
          {compatOnly ? '✓' : '　'}&nbsp;&nbsp;只顯示相容零件
        </p>
        <p className="mt-[10px] text-caption text-ink-muted">
          依機殼可用長度 {buildLimits.maxGpuLength}mm 與電源 {buildLimits.psuWatt}W 篩選
        </p>
      </button>
      <div className="md:grid md:grid-cols-2 md:gap-x-10 lg:block">
        <Group title="品牌">{allBrands.map((b) => <Check key={b} label={b} on={brands.includes(b)} onChange={() => toggle(brands, setBrands)(b)} />)}</Group>
        <Group title="顯示晶片">{allChips.map((c) => <Check key={c} label={c} on={chips.includes(c)} onChange={() => toggle(chips, setChips)(c)} />)}</Group>
        <Group title="顯示記憶體">
          <div className="flex gap-6">{allMems.map((m) => <Check key={m} label={m} on={mems.includes(m)} onChange={() => toggle(mems, setMems)(m)} />)}</div>
        </Group>
      </div>
    </>
  );

  return (
    <section className="mx-auto grid max-w-page items-start gap-6 page-x pb-12 pt-4 lg:grid-cols-[264px_1fr]">
      <details className="group rounded-card bg-surface lg:hidden" open>
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 [&::-webkit-details-marker]:hidden">
          <span className="text-h3 font-bold text-ink">篩選條件</span>
          <span className="text-body text-ink">⌄</span>
        </summary>
        <div className="px-5 pb-6">{panel}</div>
      </details>
      <Card className="hidden px-6 pb-8 pt-2 lg:block">{panel}</Card>

      <div>
        <div className="grid gap-4 sm:grid-cols-[1fr_240px] md:gap-6 xl:grid-cols-[1fr_325px]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜尋品牌、型號或規格…"
            className="h-12 rounded-card bg-surface px-5 text-body text-ink outline-none focus:ring-2 focus:ring-brand"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-12 rounded-card bg-surface px-4 text-body text-ink outline-none focus:ring-2 focus:ring-brand">
            <option value="recommended">排序：推薦優先</option>
            <option value="priceAsc">排序：價格由低到高</option>
            <option value="priceDesc">排序：價格由高到低</option>
          </select>
        </div>

        <div className="mt-[23px] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body text-ink-muted">{list.length} 項符合條件</p>
          <p className="text-body font-bold text-brand">目前配置顯示卡預算 NT$ 22,570</p>
        </div>

        {list.length === 0 ? (
          <Notice tone="warning" title="查無符合條件的零件" className="mt-5">
            請放寬篩選條件，或關閉「只顯示相容零件」再試一次。
          </Notice>
        ) : (
          <ul className="mt-5 grid grid-cols-1 gap-3 md:mt-[26px] md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {list.map((c) => (
              <li key={c.brand + c.model}>
                <GpuCard {...c} />
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 text-caption text-ink-muted">產品照片、型號、價格與相容性為版型示意，非即時庫存或檢測結果。</p>
        <Card className="mt-6 hidden h-[76px] items-center justify-between px-6 lg:flex">
          <p className="text-h3 font-bold text-ink">目前總價&nbsp;&nbsp;NT$ 49,420</p>
          <Button href="/builder" size="sm" className="w-[228px]">返回我的配置&nbsp;&nbsp;→</Button>
        </Card>
      </div>
    </section>
  );
}
