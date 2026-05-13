import type { ComponentType } from "react";
import {
  Compass,
  Bed,
  Bus,
  Landmark,
  Route,
  TrainTrack,
  Ticket,
  Ship,
} from "lucide-react";
import DashboardCard from "./DashboardCard";
import MetricBadge from "./MetricBadge";
import ProgressBar from "./ProgressBar";
import { poiCategories, routeCategories, PoiCategory } from "../data";
import { useDashboard } from "../context/DashboardContext";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  compass: Compass,
  bed: Bed,
  bus: Bus,
  landmark: Landmark,
  route: Route,
  trainTrack: TrainTrack,
  ticket: Ticket,
  ship: Ship,
};

export default function PoiRouteCard({ dimmed }: { dimmed?: boolean }) {
  return (
    <DashboardCard dimmed={dimmed}>
      <h2 className="section-title mb-2">Point Of Interest (POI)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {poiCategories.map((c) => (
          <CategoryBlock key={c.key} c={c} distance={null} />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <h2 className="section-title">Route Coverage</h2>
        <span className="text-xs font-bold text-brand-magenta">
          13,874 KM Route Length
        </span>
      </div>
      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {routeCategories.map((c) => (
          <CategoryBlock key={c.key} c={c} distance="7,815 Km" />
        ))}
      </div>
    </DashboardCard>
  );
}

function CategoryBlock({
  c,
  distance,
}: {
  c: PoiCategory;
  distance: string | null;
}) {
  const Icon = iconMap[c.icon] ?? Compass;
  const { openDetail } = useDashboard();
  const open = () =>
    openDetail({
      type: distance ? "route" : "poi",
      title: `${c.title} Detail`,
      badge: `+${c.vsd7}%`,
      trend: "positive",
      rows: [
        { label: "Category", value: c.title },
        ...(distance ? [{ label: "Distance", value: distance }] : []),
        { label: "Total Traffic", value: c.value },
        { label: "vs D-7", value: `+${c.vsd7}%` },
        { label: "vs ND", value: `${c.vsnd}%` },
        { label: "Top Location", value: c.rows[0]?.name ?? "-" },
      ],
      insight: distance
        ? "Route shows strong holiday travel volume."
        : "This POI category shows strong holiday traffic movement.",
    });
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className="text-left rounded-xl border border-slate-100 p-2 bg-white cursor-pointer hover:shadow-md hover:-translate-y-0.5 hover:border-brand-magenta/40 transition-all focus:outline-none focus:ring-2 focus:ring-brand-magenta/30"
    >
      <div className="flex items-center gap-1.5">
        <div className="w-6 h-6 rounded-md bg-brand-pink flex items-center justify-center shrink-0">
          <Icon className="w-3 h-3 text-white" />
        </div>
        <div className="text-[11px] font-semibold text-slate-700 truncate">{c.title}</div>
      </div>
      {distance && (
        <div className="mt-1 text-[10px] text-slate-500 font-medium">
          {distance}
        </div>
      )}
      <div className="mt-0.5 text-sm font-extrabold text-slate-800">
        {c.value}
      </div>
      <div className="mt-1 flex items-center gap-1.5">
        <MetricBadge value={c.vsd7.toFixed(2)} tone="green" />
        <span className="text-[10px] text-slate-500">vs D-7</span>
      </div>
      <div className="mt-1">
        <ProgressBar value={c.vsnd} />
        <div className="text-[10px] text-slate-500 mt-0.5">vs ND</div>
      </div>
      <ul className="mt-1.5 space-y-0.5">
        {c.rows.map((r) => (
          <li
            key={r.name}
            className="flex items-center justify-between text-[10px]"
          >
            <span className="text-slate-600 truncate pr-1">{r.name}</span>
            <span className="text-slate-700 font-semibold whitespace-nowrap">
              {r.value} TB{" "}
              <span
                className={
                  r.delta < 0 ? "text-orange-500" : "text-emerald-600"
                }
              >
                ({r.delta} %)
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
