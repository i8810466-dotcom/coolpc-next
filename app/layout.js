import '@fontsource-variable/noto-sans-tc';
import './globals.css';
import { CartProvider } from '@/lib/cart';

export const metadata = {
  title: '原價屋 COOLPC｜自組你的下一台電腦',
  description: '從用途、預算到每一個零件，清楚完成你的配置與估價。',
};

// viewport-fit=cover 讓頁面延伸到 iPhone 瀏海／底部橫條下方，搭配 env(safe-area-inset-*) 使用
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080e1a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
