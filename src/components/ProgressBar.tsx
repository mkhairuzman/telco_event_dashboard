interface Props {
  value: number; // 0..100
  color?: string;
  className?: string;
}
export default function ProgressBar({
  value,
  color = "#f59e0b",
  className = "",
}: Props) {
  return (
    <div className={`h-1.5 w-full bg-slate-100 rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${Math.max(2, Math.min(100, value))}%`, background: color }}
      />
    </div>
  );
}
