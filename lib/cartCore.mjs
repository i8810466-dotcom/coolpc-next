// 購物車的純邏輯：沒有 React、沒有 localStorage、不依賴商品資料。
// 所有狀態轉換都在這裡，lib/cart.js 只負責接上 React 與瀏覽器儲存。
// 這樣做的目的是讓它可以被性質測試（見 test/cart.property.mjs）。

export const emptyState = Object.freeze({
  items: [],
  coupon: null,
  user: null,
  customer: null,
  orders: [],
  lastOrder: null,
});

/** 僅取整數且至少為 1 的數量 */
const clampQty = (n) => {
  const v = Math.floor(Number(n));
  return Number.isFinite(v) && v > 0 ? v : 1;
};

/**
 * 由狀態算出金額。couponTable 形如 { COOL500: 500 }。
 * 只有被勾選的項目會計入金額，與流程圖「勾選欲購買之商品」一致。
 */
export function derive(state, couponTable = {}) {
  const selected = state.items.filter((i) => i.checked);
  const subtotal = selected.reduce((t, i) => t + i.price * i.qty, 0);
  const faceValue = state.coupon ? couponTable[state.coupon] || 0 : 0;
  const discount = Math.min(faceValue, subtotal);
  return {
    selected,
    subtotal,
    discount,
    total: subtotal - discount,
    count: state.items.reduce((t, i) => t + i.qty, 0),
  };
}

/** 訂單編號：時間戳加上同毫秒內的序號，避免連續下單撞號 */
export function orderNo(now, seq) {
  return 'CP' + now.toString(36).toUpperCase().slice(-8) + seq.toString(36).toUpperCase();
}

/**
 * 狀態轉換。永遠回傳新物件，不修改傳入的 state。
 * action: { type, ... }
 */
export function reduce(state, action, ctx = {}) {
  const couponTable = ctx.couponTable || {};

  switch (action.type) {
    case 'add': {
      const items = state.items.map((i) => ({ ...i }));
      for (const p of action.products) {
        const hit = items.find((i) => i.id === p.id);
        if (hit) hit.qty = clampQty(hit.qty + 1);
        else items.push({ ...p, qty: 1, checked: true });
      }
      return { ...state, items };
    }

    case 'toggle':
      return { ...state, items: state.items.map((i) => (i.id === action.id ? { ...i, checked: !i.checked } : i)) };

    case 'setQty':
      return { ...state, items: state.items.map((i) => (i.id === action.id ? { ...i, qty: clampQty(action.qty) } : i)) };

    case 'remove':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };

    case 'applyCoupon': {
      const code = String(action.code || '').trim().toUpperCase();
      // 無效代碼不改變狀態；已套用另一張時直接替換（流程圖：替換回原有的折價券）
      if (!couponTable[code]) return state;
      return { ...state, coupon: code };
    }

    case 'clearCoupon':
      return state.coupon === null ? state : { ...state, coupon: null };

    case 'login':
      return { ...state, user: action.user };

    case 'logout':
      return { ...state, user: null };

    case 'saveCustomer':
      return { ...state, customer: action.customer };

    case 'placeOrder': {
      const { selected, subtotal, discount, total } = derive(state, couponTable);
      // 沒有勾選任何商品時不成立訂單，避免產生金額為 0 的空訂單
      if (selected.length === 0) return state;

      const now = action.now ?? 0;
      const seq = state.orders.filter((o) => o.ts === now).length;
      const order = {
        no: orderNo(now, seq),
        ts: now,
        date: action.date ?? '',
        items: selected.map(({ id, name, price, qty, type }) => ({ id, name, price, qty, type })),
        subtotal,
        discount,
        total,
        coupon: state.coupon,
        ...action.info,
      };
      return {
        ...state,
        orders: [order, ...state.orders],
        lastOrder: order,
        coupon: null,
        items: state.items.filter((i) => !i.checked),
      };
    }

    default:
      return state;
  }
}
