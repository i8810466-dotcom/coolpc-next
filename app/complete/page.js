'use client';
import Shell from '@/components/flow/Shell';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useCart, nt } from '@/lib/cart';

export default function CompletePage() {
  const { ready, lastOrder: o } = useCart();
  if (!ready) return null;
  return (
    <Shell breadcrumb="首頁  /  訂單完成" title={o ? '訂單已送出，謝謝你！' : '沒有最近的訂單'} subtitle={o ? '我們會盡快與你確認庫存與出貨時間。' : '請從購物車開始結帳。'}>
      {o ? (
        <Card className="mx-auto max-w-[560px] p-6">
          <div className="rounded-card bg-success-bg p-5 text-success-text"><p className="text-h3 font-bold">✓ 訂單編號 {o.no}</p><p className="mt-1 text-caption">{o.date}</p></div>
          <ul className="mt-5 space-y-2 text-body">{o.items.map((i) => <li key={i.id} className="flex justify-between gap-3"><span className="truncate">{i.name} × {i.qty}</span><span>{nt(i.price * i.qty)}</span></li>)}</ul>
          <hr className="my-4 border-line" />
          <div className="flex justify-between text-h3 font-bold"><span>應付金額</span><span>{nt(o.total)}</span></div>
          <p className="mt-3 text-caption text-ink-muted">{o.pay} · {o.invoice} · 配送至 {o.customer.address}</p>
          <div className="mt-6 flex gap-3"><Button href="/orders">訂單查詢</Button><Button href="/" variant="outline">回首頁</Button></div>
        </Card>
      ) : <Button href="/cart">前往購物車</Button>}
    </Shell>
  );
}
