'use client';

import { useState } from 'react';
import { withBase } from '@/lib/asset';

/**
 * 圖片槽：永遠先畫出佔位底色，圖片載入成功才蓋上去。
 * 把檔案放進 public/images/... 就會自動顯示；缺檔時不會出現破圖。
 */
export default function Photo({ src, alt = '', fit = 'cover', className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-line to-page ${className}`}>
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={withBase(src)}
          alt={alt}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      )}
    </div>
  );
}
