'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Field from '@/components/flow/Field';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { userTypes, usePurposes } from '@/lib/data';

// 流程圖：填寫需求表單 → 預算格式檢查 → 預算過低提示 → 帶入配置
export default function RequirementsForm() {
  const router = useRouter();
  const sp = useSearchParams();
  // 從首頁用途卡片帶入的用途；沒有就用預設值
  const incoming = sp.get('purpose');
  const [type, setType] = useState(userTypes[0]);
  const [purpose, setPurpose] = useState(usePurposes.includes(incoming) ? incoming : usePurposes[0]);
  const [min, setMin] = useState('30000');
  const [max, setMax] = useState('50000');
  const [pref, setPref] = useState('');
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const a = Number(min), b = Number(max);
    if (!/^\d+$/.test(min) || !/^\d+$/.test(max) || a > b) return setErr('請輸入有效的預算區間（數字，且下限不可大於上限）');
    if (b < 20000) return setErr('預算過低，目前沒有對應組合，建議調高預算至 NT$ 20,000 以上');
    setErr('');
    router.push(`/recommended?min=${a}&max=${b}&purpose=${encodeURIComponent(purpose)}&pref=${encodeURIComponent(pref)}`);
  };

  const chip = (on) => `rounded-button border px-4 py-2 text-body ${on ? 'border-brand bg-brand-subtle font-bold text-brand' : 'border-line-strong bg-surface text-ink'}`;

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-[720px]">
        <Card className="space-y-8 p-6 sm:p-8">
          <div>
            <p className="text-caption font-bold text-ink">使用者類型</p>
            <div className="mt-3 flex flex-wrap gap-3">{userTypes.map((t) => <button type="button" key={t} className={chip(t === type)} onClick={() => setType(t)}>{t}</button>)}</div>
          </div>
          <div>
            <p className="text-caption font-bold text-ink">主要用途</p>
            <div className="mt-3 flex flex-wrap gap-3">{usePurposes.map((t) => <button type="button" key={t} className={chip(t === purpose)} onClick={() => setPurpose(t)}>{t}</button>)}</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="預算下限（NT$）" value={min} onChange={(e) => setMin(e.target.value)} inputMode="numeric" />
            <Field label="預算上限（NT$）" value={max} onChange={(e) => setMax(e.target.value)} inputMode="numeric" />
          </div>
          <Field label="細部偏好（選填）" value={pref} onChange={(e) => setPref(e.target.value)} placeholder="例如：白色機殼、小型機身、靜音" />
          {err && <p className="text-body font-bold text-warning-text">{err}</p>}
          <Button type="submit" block>查看推薦組合  →</Button>
        </Card>
    </form>
  );
}
