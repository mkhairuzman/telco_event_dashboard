import DashboardCard from "./DashboardCard";
import MetricBadge from "./MetricBadge";
import { topCities } from "../data";
import { useDashboard } from "../context/DashboardContext";

interface Props {
  dimmed?: boolean;
  className?: string;
}

export default function TopCitiesCard({ dimmed, className = "" }: Props) {
  const { openDetail } = useDashboard();
  const avg = topCities.reduce((s, c) => s + c.delta, 0) / topCities.length;

  return (
    <DashboardCard title="Top Cities" dimmed={dimmed} className={className}>
      <ul className="divide-y divide-slate-100">
        {topCities.map((c, i) => (
          <li key={c.name}>
            <button
              type="button"
              onClick={() =>
                openDetail({
                  type: "city",
                  title: `${c.name} Detail`,
                  badge: `${c.delta.toFixed(2)}%`,
                  trend: c.delta < 0 ? "negative" : "positive",
                  rows: [
                    { label: "City", value: c.name },
                    { label: "Volume", value: `${c.value.toFixed(2)} TB` },
                    { label: "Change vs ND", value: `${c.delta.toFixed(2)}%` },
                    { label: "Rank", value: `#${i + 1}` },
                    { label: "Region", value: "JABO" },
                  ],
                  insight:
                    "This city contributes significantly to total traffic movement.",
                })
              }
              className="w-full flex items-center justify-between py-1.5 gap-2 text-left hover:bg-slate-50 rounded-md px-1 -mx-1 focus:outline-none focus:ring-2 focus:ring-brand-magenta/20 transition-colors"
            >
              <span className="text-[11px] font-semibold text-slate-700 truncate">
                {c.name}
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-bold text-slate-800">
                  {c.value.toFixed(2)} TB
                </span>
                <MetricBadge value={c.delta.toFixed(2)} tone="orange" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
          Average Decline
        </span>
        <span className="text-[11px] font-extrabold text-orange-500">
          {avg.toFixed(2)}%
        </span>
      </div>
    </DashboardCard>
  );
}
