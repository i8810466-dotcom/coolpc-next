/**
 * Figma 變數 → Tailwind tokens
 * 顏色值定義在 app/globals.css 的 CSS 變數（名稱對應 Figma 變數的 WEB code syntax），
 * 這裡只負責把它們映射成 Tailwind 的 class 名稱。
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--color-bg-page)',
        surface: 'var(--color-bg-surface)',
        brand: {
          DEFAULT: 'var(--color-brand-primary)',
          subtle: 'var(--color-brand-subtle)',
        },
        ink: {
          DEFAULT: 'var(--color-text-primary)',
          muted: 'var(--color-text-secondary)',
          onbrand: 'var(--color-text-on-brand)',
        },
        line: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
        },
        success: {
          text: 'var(--color-success-text)',
          bg: 'var(--color-success-bg)',
        },
        warning: {
          text: 'var(--color-warning-text)',
          bg: 'var(--color-warning-bg)',
        },
        night: {
          base: 'var(--color-dark-bg-base)',
          raised: 'var(--color-dark-bg-raised)',
          panel: 'var(--color-dark-bg-panel)',
          text: 'var(--color-dark-text-primary)',
          strong: 'var(--color-dark-text-strong)',
          muted: 'var(--color-dark-text-secondary)',
          line: 'var(--color-dark-border)',
        },
      },
      fontSize: {
        h1: ['var(--font-size-h1)', { lineHeight: '1.5' }],
        h2: ['var(--font-size-h2)', { lineHeight: '1.5' }],
        h3: ['var(--font-size-h3)', { lineHeight: '1.5' }],
        body: ['var(--font-size-body)', { lineHeight: '1.5' }],
        caption: ['var(--font-size-caption)', { lineHeight: '1.5' }],
      },
      fontWeight: {
        regular: 'var(--font-weight-regular)',
        medium: 'var(--font-weight-medium)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
      },
      borderRadius: {
        input: 'var(--radius-input)',
        button: 'var(--radius-button)',
        card: 'var(--radius-card)',
        section: 'var(--radius-section)',
      },
      spacing: {
        xs: 'var(--space-xs)',
        sm: 'var(--space-sm)',
        md: 'var(--space-md)',
        lg: 'var(--space-lg)',
        xl: 'var(--space-xl)',
        '2xl': 'var(--space-2xl)',
      },
      opacity: {
        disabled: 'var(--opacity-disabled)',
        overlay: 'var(--opacity-overlay)',
      },
      fontFamily: {
        sans: ['"Noto Sans TC Variable"', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1440px',
      },
    },
  },
  plugins: [],
};
