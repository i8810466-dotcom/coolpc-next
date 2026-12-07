'use client';
import { useState } from 'react';
import Shell from '@/components/flow/Shell';
import Card from '@/components/ui/Card';
import { useCart, nt } from '@/lib/cart';

// 流程圖終點：訂單查詢系統
export default function OrdersPage() {
  const { ready, orders } = useCart();
  const [q, setQ] = useState('');
  if (!ready) return null;
  const list = orders.filter((o) => o.no.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Shell breadcrumb="首頁  /  訂單查詢" title="訂單查詢" subtitle="輸入訂單編號，或直接查看最近的訂單。">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="訂單編號，例如 CP12345678" className="h-12 w-full rounded-input border border-line-strong bg-surface px-4 text-body outline-none focus:border-brand" />
      <div className="mt-6 space-y-4">
        {list.length === 0 && <Card className="p-6 text-body text-ink-muted">查無訂單。</Card>}
        {list.map((o) => (
          <Card key={o.no} className="p-6">
            <div className="flex flex-wrap justify-between gap-2"><p className="text-body font-bold text-ink">{o.no}</p><p className="text-caption text-ink-muted">{o.date}</p></div>
            <p className="mt-2 text-caption text-ink-muted">{o.items.map((i) => `${i.name}×${i.qty}`).join('、')}</p>
            <p className="mt-3 text-h3 font-bold text-ink">{nt(o.total)} <span className="text-caption font-normal text-success-text">處理中</span></p>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
