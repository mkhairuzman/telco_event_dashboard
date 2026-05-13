interface Props {
  value: number | string;
  suffix?: string;
  tone?: "green" | "orange" | "grey";
  className?: string;
}
export default function MetricBadge({
  value,
  suffix = "%",
  tone = "green",
  className = "",
}: Props) {
  const cls =
    tone === "green"
      ? "badge-green"
      : tone === "orange"
      ? "badge-orange"
      : "badge-grey";
  return (
    <span className={`${cls} ${className}`}>
      {value}
      {suffix}
    </span>
  );
}
