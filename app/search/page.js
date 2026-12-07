'use client';
import { useState } from 'react';
import Shell from '@/components/flow/Shell';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { catalog } from '@/lib/data';
import { useCart, nt } from '@/lib/cart';

// 流程圖：顯示查詢介面 → 輸入目標 → 搜索資料庫 → 表單式列出 → 加入購物車 → 繼續購物 / 進入購物車
export default function SearchPage() {
  const cart = useCart();
  const [q, setQ] = useState('');
  const [added, setAdded] = useState(null);
  const list = catalog.filter((c) => (c.name + c.type + c.spec).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <Shell breadcrumb="首頁  /  零件查詢" title="查詢零組件" subtitle="輸入型號、類別或規格，直接加入購物車。">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="搜尋，例如：RTX 5070、DDR5、機殼"
        className="h-12 w-full rounded-input border border-line-strong bg-surface px-4 text-body outline-none focus:border-brand"
      />
      <Card className="mt-6 divide-y divide-line">
        {list.length === 0 && <p className="p-6 text-body text-ink-muted">查無符合條件的零件。</p>}
        {list.map((c) => (
          <div key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
            <span className="w-24 shrink-0 text-caption font-bold text-brand">{c.type}</span>
            <div className="min-w-0 flex-1">
              <p className="text-body font-bold text-ink">{c.name}</p>
              <p className="text-caption text-ink-muted">{c.spec}</p>
            </div>
            <span className="text-body font-bold text-ink sm:w-32 sm:text-right">{nt(c.price)}</span>
            <Button size="sm" onClick={() => { cart.addItems([c]); setAdded(c.name); }}>加入購物車</Button>
          </div>
        ))}
      </Card>
      {added && (
        <div className="fixed inset-x-4 bottom-6 z-40 mx-auto flex max-w-[560px] items-center justify-between gap-4 rounded-card bg-night-panel p-4 text-night-text shadow-lg">
          <span className="truncate text-body">已加入：{added}</span>
          <span className="flex shrink-0 gap-3">
            <Button size="sm" variant="outlineDark" onClick={() => setAdded(null)}>繼續購物</Button>
            <Button size="sm" href="/cart">進入購物車</Button>
          </span>
        </div>
      )}
    </Shell>
  );
}
