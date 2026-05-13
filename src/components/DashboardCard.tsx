import { ReactNode } from "react";

interface Props {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  dimmed?: boolean;
  bodyClass?: string;
}
export default function DashboardCard({
  title,
  right,
  children,
  className = "",
  dimmed = false,
  bodyClass = "",
}: Props) {
  return (
    <section
      className={`card card-hover ${
        dimmed ? "opacity-50" : ""
      } ${className}`}
    >
      {(title || right) && (
        <header className="flex items-center justify-between px-3.5 pt-3 pb-1.5">
          {title && <h2 className="section-title">{title}</h2>}
          {right && <div className="text-xs">{right}</div>}
        </header>
      )}
      <div className={`px-3.5 pb-3 ${bodyClass}`}>{children}</div>
    </section>
  );
}
