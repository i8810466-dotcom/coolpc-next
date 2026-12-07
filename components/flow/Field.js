/** 表單欄位（label + input + 錯誤訊息） */
export default function Field({ label, error, hint, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-caption font-bold text-ink">{label}</span>
      <input
        {...props}
        className={`mt-2 h-12 w-full rounded-input border bg-surface px-4 text-body text-ink outline-none focus:border-brand ${
          error ? 'border-warning-text' : 'border-line-strong'
        }`}
      />
      {error ? <span className="mt-1 block text-caption text-warning-text">{error}</span> : hint ? <span className="mt-1 block text-caption text-ink-muted">{hint}</span> : null}
    </label>
  );
}
