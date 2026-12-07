'use client';
import Link from 'next/link';
import { useCart } from '@/lib/cart';

/** 導覽列的購物車連結，顯示目前件數（未載入完成前不顯示數字，避免 hydration 不一致） */
export default function CartLink({ className = '' }) {
  const cart = useCart();
  const n = cart?.ready ? cart.count : 0;
  return (
    <Link href="/cart" className={`relative whitespace-nowrap ${className}`}>
      購物車
      {n > 0 && (
        <span className="ml-2 inline-flex min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-caption font-bold text-ink-onbrand">
          {n}
        </span>
      )}
    </Link>
  );
}
