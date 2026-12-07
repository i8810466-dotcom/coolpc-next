import Link from 'next/link';

const variants = {
  primary: 'bg-brand text-ink-onbrand',
  outline: 'bg-surface text-ink border border-line-strong',
  outlineDark: 'border border-night-line text-night-strong',
  subtle: 'bg-brand-subtle text-brand',
};

const sizes = {
  md: 'h-12 px-6',
  sm: 'h-11 px-4',
};

export default function Button({ href, onClick, type = 'button', disabled = false, variant = 'primary', size = 'md', block = false, className = '', children }) {
  const cls = [
    'inline-flex items-center justify-center rounded-button font-bold text-body transition-opacity hover:opacity-90',
    variants[variant],
    sizes[size],
    block ? 'w-full' : '',
    disabled ? 'pointer-events-none opacity-disabled' : '',
    className,
  ].join(' ');

  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
