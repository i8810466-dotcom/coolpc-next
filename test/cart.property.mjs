// 購物車純邏輯的性質測試。
// 作法：用固定種子的亂數產生操作序列，每一步都把舊狀態深度凍結，
// 再檢查一組不變量。任何一條不成立就印出可重現的種子與操作序列。
//
//   node test/cart.property.mjs [回合數]

import { emptyState, reduce, derive } from '../lib/cartCore.mjs';

const couponTable = { COOL500: 500, NEWUSER200: 200 };

// ---- 可重現的亂數（mulberry32）----
const rng = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const deepFreeze = (o) => {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    Object.values(o).forEach(deepFreeze);
  }
  return o;
};

const products = Array.from({ length: 6 }, (_, i) => ({
  id: 'p' + i,
  type: '零件',
  name: '商品 ' + i,
  spec: 'spec',
  price: [1290, 2690, 2990, 9990, 21990, 49420][i],
}));

function randomAction(r, state) {
  const ids = state.items.map((i) => i.id);
  const pick = (a) => a[Math.floor(r() * a.length)];
  const pool = [
    () => ({ type: 'add', products: [pick(products)] }),
    () => ({ type: 'add', products: products.filter(() => r() < 0.5) }),
    () => (ids.length ? { type: 'toggle', id: pick(ids) } : { type: 'noop' }),
    // 故意送出非法數量：0、負數、小數、NaN、字串
    () => (ids.length ? { type: 'setQty', id: pick(ids), qty: pick([0, -3, 2.7, NaN, '4', 1, 2, 99]) } : { type: 'noop' }),
    () => (ids.length ? { type: 'remove', id: pick(ids) } : { type: 'noop' }),
    () => ({ type: 'applyCoupon', code: pick(['COOL500', 'newuser200', '  cool500 ', 'BAD', '']) }),
    () => ({ type: 'clearCoupon' }),
    () => ({ type: 'placeOrder', now: Math.floor(r() * 3) + 1_700_000_000_000, info: { pay: '信用卡' } }),
  ];
  return pick(pool)();
}

const INVARIANTS = [
  ['I1 總額不為負', (s, d) => d.total >= 0],
  ['I2 折扣不超過小計', (s, d) => d.discount <= d.subtotal],
  ['I3 折扣不為負', (s, d) => d.discount >= 0],
  ['I4 總額 = 小計 − 折扣', (s, d) => d.total === d.subtotal - d.discount],
  ['I5 數量皆為 ≥1 的整數', (s) => s.items.every((i) => Number.isInteger(i.qty) && i.qty >= 1)],
  ['I6 品項 id 不重複', (s) => new Set(s.items.map((i) => i.id)).size === s.items.length],
  ['I7 件數 = 各品項數量總和', (s, d) => d.count === s.items.reduce((t, i) => t + i.qty, 0)],
  ['I8 小計 = 已勾選項目金額總和', (s, d) => d.subtotal === s.items.filter((i) => i.checked).reduce((t, i) => t + i.price * i.qty, 0)],
  ['I9 訂單編號不重複', (s) => new Set(s.orders.map((o) => o.no)).size === s.orders.length],
  ['I10 每張訂單金額自洽且非空', (s) => s.orders.every((o) => o.items.length > 0 && o.total === o.subtotal - o.discount && o.total >= 0)],
  ['I11 套用中的折價券必為有效代碼', (s) => s.coupon === null || couponTable[s.coupon] !== undefined],
];

const rounds = Number(process.argv[2] || 2000);
const steps = 40;
let checked = 0;
const failures = [];

for (let seed = 1; seed <= rounds; seed++) {
  const r = rng(seed);
  let state = deepFreeze(structuredClone(emptyState));
  const trace = [];

  for (let k = 0; k < steps; k++) {
    const action = randomAction(r, state);
    trace.push(action.type + (action.qty !== undefined ? `(${String(action.qty)})` : '') + (action.code ? `(${action.code})` : ''));
    const before = state;
    const ordersBefore = state.orders.length;

    let next;
    try {
      next = reduce(before, action, { couponTable });
    } catch (e) {
      failures.push({ seed, k, inv: '丟出例外（多半是修改了凍結的舊狀態）', msg: e.message, trace: [...trace] });
      break;
    }
    deepFreeze(next);
    const d = derive(next, couponTable);
    checked++;

    for (const [name, fn] of INVARIANTS) {
      if (!fn(next, d)) {
        failures.push({ seed, k, inv: name, trace: [...trace], snapshot: { items: next.items, coupon: next.coupon, orders: next.orders.length } });
      }
    }

    // 下單後的後置條件
    if (action.type === 'placeOrder' && next.orders.length > ordersBefore) {
      if (next.items.some((i) => i.checked)) failures.push({ seed, k, inv: 'I12 下單後不應留下已勾選項目', trace: [...trace] });
      if (next.coupon !== null) failures.push({ seed, k, inv: 'I13 下單後折價券應清空', trace: [...trace] });
      if (next.orders.length !== ordersBefore + 1) failures.push({ seed, k, inv: 'I14 一次下單只新增一張訂單', trace: [...trace] });
    }

    state = next;
  }
  if (failures.length > 8) break;
}

console.log(`檢查 ${checked} 個狀態，${INVARIANTS.length + 3} 條不變量，種子 1–${rounds}`);
if (!failures.length) {
  console.log('全部通過，沒有找到反例。');
} else {
  console.log(`找到 ${failures.length} 個反例：\n`);
  for (const f of failures.slice(0, 8)) {
    console.log(`✗ ${f.inv}  (seed=${f.seed}, step=${f.k})`);
    if (f.msg) console.log(`   ${f.msg}`);
    console.log(`   操作：${f.trace.join(' → ')}`);
    if (f.snapshot) console.log(`   狀態：${JSON.stringify(f.snapshot)}`);
    console.log();
  }
  process.exitCode = 1;
}
