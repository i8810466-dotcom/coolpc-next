const tones = {
  success: 'bg-success-bg text-success-text',
  warning: 'bg-warning-bg text-warning-text',
  neutral: 'bg-line text-ink-muted',
};

/** 狀態提示區塊：標題 + 說明 */
export default function Notice({ tone = 'neutral', title, children, className = '' }) {
  return (
    <div className={`rounded-button px-4 py-3 ${tones[tone]} ${className}`}>
      {title && <p className="text-body font-bold">{title}</p>}
      {children && <p className="mt-1 text-caption">{children}</p>}
    </div>
  );
}
