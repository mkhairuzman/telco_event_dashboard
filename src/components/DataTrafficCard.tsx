import {
  Area,
  ComposedChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import DashboardCard from "./DashboardCard";
import { dataTrafficSeries } from "../data";
import { useDashboard } from "../context/DashboardContext";

export default function DataTrafficCard({
  dimmed,
  className = "",
}: {
  dimmed?: boolean;
  className?: string;
}) {
  const { openDetail } = useDashboard();
  return (
    <DashboardCard
      title="DATA TRAFFIC"
      dimmed={dimmed}
      className={`${className} flex flex-col`}
      bodyClass="flex-1 flex flex-col"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px] gap-3 items-stretch flex-1 min-h-0">
        <div className="min-h-[230px] sm:min-h-[260px] lg:min-h-0 lg:h-full min-w-0 -ml-2 flex flex-col">
          <div className="flex items-center gap-3 text-[10px] mb-1 ml-3">
            <Legend color="#EC307B" label="Current" dot />
            <Legend color="#1E22AA" label="NormalDay" tri />
          </div>
          <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={dataTrafficSeries}
              margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="trafficBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B6FD8" stopOpacity={0.75} />
                  <stop offset="100%" stopColor="#5B6FD8" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 9, fill: "#64748b" }}
                interval={1}
                angle={-55}
                textAnchor="end"
                height={56}
                tickMargin={2}
              />
              <YAxis
                tick={{ fontSize: 9, fill: "#64748b" }}
                tickFormatter={(v) => `${v / 1000}K`}
                domain={[10000, 50000]}
                ticks={[10000, 20000, 30000, 40000, 50000]}
                width={36}
              />
              <Tooltip
                contentStyle={{
                  fontSize: 11,
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              />
              <Area
                type="monotone"
                dataKey="normal"
                stroke="none"
                fill="url(#trafficBlue)"
                name="Area"
                isAnimationActive={false}
                legendType="none"
              />
              <Line
                type="monotone"
                dataKey="normal"
                stroke="#3A4BC7"
                strokeWidth={1.5}
                name="NormalDay"
                dot={{ r: 3, fill: "#fff", stroke: "#3A4BC7", strokeWidth: 1.5 }}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="current"
                stroke="#F05A8A"
                strokeWidth={1.5}
                name="Current"
                dot={{ r: 3.5, fill: "#fff", stroke: "#F05A8A", strokeWidth: 1.5 }}
                activeDot={{ r: 4.5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 lg:h-full lg:justify-between">
          <button
            type="button"
            onClick={() =>
              openDetail({
                type: "traffic",
                title: "Data Traffic Detail",
                badge: "-12.9% vs ND",
                trend: "negative",
                rows: [
                  { label: "Current Volume", value: "29,894 TB" },
                  { label: "Compared to D-7", value: "+3.49%" },
                  { label: "Compared to Normal Day", value: "-12.9%" },
                  { label: "Peak Date", value: "29 Dec 2025" },
                  { label: "Lowest Date", value: "19 Jan 2026" },
                ],
                insight:
                  "Traffic decreased compared to normal day, but remains higher than D-7.",
              })
            }
            className="relative overflow-hidden rounded-2xl bg-pink-pill text-white px-4 py-3.5 shadow-lg flex items-baseline justify-center gap-1.5 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus:ring-2 focus:ring-brand-magenta/40"
          >
            <span className="text-2xl md:text-3xl font-extrabold leading-none tracking-tight">
              29,894
            </span>
            <span className="text-sm font-semibold opacity-90">TB</span>
            <span className="pointer-events-none absolute -right-4 -top-4 w-16 h-16 rounded-full bg-white/10" />
          </button>

          <InsightCard
            tone="green"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            value="3.49%"
            label="Compared To D-7"
            onClick={() =>
              openDetail({
                type: "traffic-d7",
                title: "D-7 Comparison Detail",
                badge: "+3.49%",
                trend: "positive",
                rows: [
                  { label: "Current Volume", value: "29,894 TB" },
                  { label: "D-7 Volume", value: "28,883 TB" },
                  { label: "Delta", value: "+1,011 TB" },
                  { label: "Change %", value: "+3.49%" },
                ],
                insight: "Traffic improved compared to the same day last week.",
              })
            }
          />

          <InsightCard
            tone="orange"
            icon={<ArrowDownRight className="w-3.5 h-3.5" />}
            value="-12.9%"
            label="Compared To Normal Day"
            onClick={() =>
              openDetail({
                type: "traffic-nd",
                title: "Normal Day Comparison Detail",
                badge: "-12.9%",
                trend: "negative",
                rows: [
                  { label: "Current Volume", value: "29,894 TB" },
                  { label: "Normal Day Volume", value: "34,322 TB" },
                  { label: "Delta", value: "-4,428 TB" },
                  { label: "Change %", value: "-12.9%" },
                ],
                insight:
                  "Volume below normal day baseline. Monitor capacity drivers.",
              })
            }
          />

          <OperatorRow
            operator="XL"
            label="Operator X"
            value="29,894 TB"
            pct="-12.9%"
            tone="orange"
            barPct={68}
          />
          <OperatorRow
            operator="sf"
            label="SF"
            value="- TB"
            pct="32.9%"
            tone="green"
            barPct={32}
          />
        </div>
      </div>
    </DashboardCard>
  );
}

function InsightCard({
  tone,
  icon,
  value,
  label,
  onClick,
}: {
  tone: "green" | "orange";
  icon: React.ReactNode;
  value: string;
  label: string;
  onClick?: () => void;
}) {
  const cls =
    tone === "green"
      ? "bg-emerald-50/70 border-emerald-100 text-emerald-600"
      : "bg-orange-50/70 border-orange-100 text-orange-500";
  const ringCls =
    tone === "green" ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-600";
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`rounded-xl border px-3 py-2.5 flex items-center gap-2.5 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-brand-magenta/30 ${cls}`}
    >
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${ringCls}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-sm font-extrabold leading-none">{value}</div>
        <div className="text-[11px] text-slate-500 mt-1 leading-tight">{label}</div>
      </div>
    </div>
  );
}

function OperatorRow({
  operator,
  label,
  value,
  pct,
  tone,
  barPct,
}: {
  operator: string;
  label: string;
  value: string;
  pct: string;
  tone: "green" | "orange";
  barPct: number;
}) {
  const color = tone === "green" ? "text-emerald-600" : "text-orange-500";
  const bar = tone === "green" ? "bg-emerald-400" : "bg-orange-400";
  return (
    <div className="rounded-xl bg-white border border-slate-100 px-3 py-2.5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-9 h-7 rounded-md flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
              operator === "XL"
                ? "text-brand-blue bg-blue-50"
                : "text-orange-500 bg-orange-50"
            }`}
          >
            {operator}
          </div>
          <span className="text-[11px] font-semibold text-slate-600 truncate">
            {label}
          </span>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold leading-none">{value}</div>
          <div className={`text-[10px] font-semibold mt-1 ${color}`}>
            {pct} vs ND
          </div>
        </div>
      </div>
      <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${bar} rounded-full`}
          style={{ width: `${Math.max(4, Math.min(100, barPct))}%` }}
        />
      </div>
    </div>
  );
}

function Legend({
  color,
  label,
  dot,
  tri,
}: {
  color: string;
  label: string;
  dot?: boolean;
  tri?: boolean;
}) {
  return (
    <span className="flex items-center gap-1 text-slate-600">
      {dot && (
        <span
          className="inline-block w-2 h-2 rounded-full border"
          style={{ borderColor: color }}
        />
      )}
      {tri && (
        <span
          className="inline-block w-0 h-0"
          style={{
            borderLeft: "4px solid transparent",
            borderRight: "4px solid transparent",
            borderBottom: `6px solid ${color}`,
          }}
        />
      )}
      {label}
    </span>
  );
}
