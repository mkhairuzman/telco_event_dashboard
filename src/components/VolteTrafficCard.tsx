import DashboardCard from "./DashboardCard";
import { useDashboard } from "../context/DashboardContext";

export default function VolteTrafficCard({ dimmed }: { dimmed?: boolean }) {
  const { openDetail } = useDashboard();
  return (
    <DashboardCard title="VoLTE Traffic" dimmed={dimmed}>
      <button
        type="button"
        onClick={() =>
          openDetail({
            type: "volte",
            title: "VoLTE Traffic Detail",
            rows: [
              { label: "Current Volume", value: "1,432,708.19 Kerl" },
              { label: "D-7 Volume", value: "1,428,923.71 Kerl" },
              { label: "ND Volume", value: "1,417,280.16 Kerl" },
              { label: "vs D-7", value: "+0.26%" },
              { label: "vs ND", value: "+1.09%" },
            ],
            insight: "VoLTE traffic stable across the comparison window.",
          })
        }
        className="text-left w-full hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-brand-magenta/30 rounded-md"
      >
        <div className="text-xl md:text-2xl font-extrabold text-slate-800 leading-tight">
          1,432,708.19{" "}
          <span className="text-xs font-semibold text-slate-500">Kerl</span>
        </div>
      </button>
      <Row value="1,428,923.71" label="vs D-7" pct={68} />
      <Row value="1,417,280.16" label="vs ND" pct={62} />
    </DashboardCard>
  );
}

function Row({ value, label, pct }: { value: string; label: string; pct: number }) {
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-[11px] mb-1">
        <span className="font-semibold text-slate-700">
          {value} <span className="text-slate-400 font-normal">Kerl</span>
        </span>
        <span className="text-slate-500">{label}</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
