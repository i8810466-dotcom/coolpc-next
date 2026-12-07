'use client';
import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import AddBuildButton from '@/components/cart/AddBuildButton';

/**
 * blank=true 代表「自由搭配」建立的空白配置單。
 * 流程圖：點擊「確認我的配置」→ 判斷 8 項核心零件是否皆已選擇
 *         → 否：跳出提示「尚有零件未選擇，請先補齊」，留在本頁
 *         → 是：進入配置確認頁
 */
export default function BuildSummary({ blank = false }) {
  const filled = blank ? 0 : 8;
  const complete = filled === 8;
  const [warn, setWarn] = useState(false);

  return (
    <Card className="p-6">
      <h2 className="text-h3 font-bold text-ink">配置摘要</h2>
      <p className="mt-5 text-body text-ink-muted">已完成 {filled} / 8 項核心零件</p>
      <div className="mt-[18px] h-1 rounded-input bg-line">
        <div className="h-1 rounded-input bg-brand transition-all" style={{ width: `${(filled / 8) * 100}%` }} />
      </div>

      {complete ? (
        <div className="mt-6 rounded-button bg-success-bg p-4 text-success-text">
          <p className="text-body font-bold">✓&nbsp;&nbsp;基本相容性通過</p>
          <p className="mt-[10px] text-caption">AM5 / DDR5 規格一致，尚待專人確認。</p>
        </div>
      ) : (
        <Notice tone="warning" title="尚未完成配置" className="mt-6">
          還有 {8 - filled} 項核心零件未選擇，補齊後才能進行確認。
        </Notice>
      )}

      <div className="mt-[27px] flex items-center justify-between">
        <span className="text-body text-ink-muted">預估耗電量</span>
        <span className="text-body font-bold text-ink">{complete ? '415 W / 750 W' : '— / 750 W'}</span>
      </div>
      <div className="mt-4 h-2 rounded-input bg-line">
        <div className="h-2 rounded-input bg-brand" style={{ width: complete ? '55%' : '0%' }} />
      </div>
      <p className="mt-2 text-caption text-ink-muted">{complete ? '電源餘裕 335 W' : '選齊零件後計算'}</p>

      <p className="mt-[26px] text-body text-ink-muted">目前總價</p>
      <p className="mt-1 text-h1 font-bold text-ink">{complete ? 'NT$ 49,420' : 'NT$ 0'}</p>
      <p className="mt-1 text-caption text-ink-muted">含稅&nbsp;·&nbsp;不含作業系統及周邊</p>

      {warn && (
        <Notice tone="warning" title="尚有零件未選擇，請先補齊" className="mt-5">
          8 項核心零件都選好之後，才能進入配置確認。
        </Notice>
      )}

      <div className="mt-[21px] space-y-3">
        {complete ? (
          <Button href="/review" block>確認我的配置&nbsp;&nbsp;→</Button>
        ) : (
          <Button block onClick={() => setWarn(true)}>確認我的配置&nbsp;&nbsp;→</Button>
        )}
        {complete ? <AddBuildButton block variant="outline" label="加入購物車" /> : <Button variant="outline" block href="/builder/gpu/">去挑零件</Button>}
      </div>
      <p className="mt-[22px] whitespace-pre text-body text-brand">儲存配置     /     分享配置</p>
    </Card>
  );
}
