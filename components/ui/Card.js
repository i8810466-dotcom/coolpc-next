/** 白底圓角卡片（Figma：radius/卡片） */
export default function Card({ className = '', children, ...rest }) {
  return (
    <div className={`rounded-card bg-surface ${className}`} {...rest}>
      {children}
    </div>
  );
}
