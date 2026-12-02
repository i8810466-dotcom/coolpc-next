import '@fontsource-variable/noto-sans-tc';
import './globals.css';

export const metadata = {
  title: '原價屋 COOLPC｜自組你的下一台電腦',
  description: '從用途、預算到每一個零件，清楚完成你的配置與估價。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
