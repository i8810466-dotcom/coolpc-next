'use client';

import { useEffect, useState } from 'react';
import { withBase } from '@/lib/asset';

/**
 * 圖片槽：永遠先畫出佔位底色；用 Image() 預先確認檔案存在、載入成功後才插入 <img>，
 * 所以缺檔時不會出現破圖圖示或 alt 文字。把檔案放進 public/images/... 就會自動顯示。
 *
 * 若呼叫端傳入 absolute / fixed 等定位 class，就不再套用 relative（避免互相覆蓋）。
 */
export default function Photo({ src, alt = '', fit = 'cover', className = '' }) {
  const [ok, setOk] = useState(false);
  const url = src ? withBase(src) : null;

  useEffect(() => {
    if (!url) return undefined;
    let active = true;
    const img = new Image();
    img.onload = () => active && setOk(true);
    img.onerror = () => active && setOk(false);
    img.src = url;
    return () => {
      active = false;
    };
  }, [url]);

  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);

  return (
    <div
      role="img"
      aria-label={alt}
      className={`${positioned ? '' : 'relative'} overflow-hidden bg-gradient-to-br from-line to-page ${className}`}
    >
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt=""
          className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      )}
    </div>
  );
}
