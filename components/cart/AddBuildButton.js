'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { useCart } from '@/lib/cart';
import { catalog } from '@/lib/data';

/** 把目前 8 項核心零件批次寫入購物車並前往購物車（流程圖：加入購物車 → 步驟4） */
export default function AddBuildButton({ label = '加入購物車  →', variant = 'primary', size, block }) {
  const cart = useCart();
  const router = useRouter();
  return (
    <Button
      variant={variant}
      size={size}
      block={block}
      onClick={() => {
        cart.addItems(catalog.filter((c) => c.id.startsWith('p')));
        router.push('/cart');
      }}
    >
      {label}
    </Button>
  );
}
