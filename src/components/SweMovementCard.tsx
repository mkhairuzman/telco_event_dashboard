import type { ReactNode } from "react";
import {
  Area,
  ComposedChart,
  CartesianGrid,
  Label,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Car, Building2, MapPin } from "lucide-react";
import DashboardCard from "./DashboardCard";
import MetricBadge from "./MetricBadge";
import { sweMovementSeries } from "../data";
import { useDashboard } from "../context/DashboardContext";

export default function SweMovementCard({ dimmed }: { dimmed?: boolean }) {
  const { openDetail } = useDashboard();
  return (
    <DashboardCard title="SWE Movement" dimmed={dimmed}>
      <div className="flex flex-col gap-6">
        <div className="h-[220px] min-w-0 -mx-1">
          <div className="flex items-center gap-3 text-[10px] mb-1 ml-3 text-slate-600">
            <span className="flex items-center gap-1">
              <span
                className="inline-block w-0 h-0"
                style={{
                  borderLeft: "4px solid transparent",
                  borderRight: "4px solid transparent",
                  borderBottom: "6px solid #F53D7F",
                }}
              />
              Operator X Movement
            </span>
            <span className="flex items-center gap-1">
              <span
                className="inline-block w-2 h-2 rounded-full border-2 bg-white"
                style={{ borderColor: "#5B63D8" }}
              />
              Moving Rate (%)
            </span>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={sweMovementSeries}
              margin={{ top: 8, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="movePink" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF4F8B" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#FF4F8B" stopOpacity={0.15} />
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
                yAxisId="left"
                tick={{ fontSize: 9, fill: "#64748b" }}
                tickFormatter={(v) => `${v / 1_000_000}M`}
                domain={[0, 6_000_000]}
                ticks={[0, 1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000, 6_000_000]}
                width={40}
              >
                <Label
                  value="Mio User"
                  angle={-90}
                  position="insideLeft"
                  style={{ fontSize: 9, fill: "#94a3b8", textAnchor: "middle" }}
                />
              </YAxis>
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 9, fill: "#64748b" }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 12]}
                ticks={[0, 2, 4, 6, 8, 10, 12]}
                width={34}
              >
                <Label
                  value="%"
                  angle={-90}
                  position="insideRight"
                  style={{ fontSize: 9, fill: "#94a3b8", textAnchor: "middle" }}
                />
              </YAxis>
              <Tooltip
                contentStyle={{
                  fontSize: 11,
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="movement"
                stroke="#F53D7F"
                fill="url(#movePink)"
                strokeWidth={1.5}
                name="Operator X Movement"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="rate"
                stroke="#5B63D8"
                strokeWidth={1.5}
                name="Moving Rate (%)"
                dot={{ r: 3, fill: "#fff", stroke: "#5B63D8", strokeWidth: 1.5 }}
                activeDot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
          <SummaryItem
            icon={<Car className="w-4 h-4 text-white" />}
            title="National Movement"
            value="2,719,776 Mio"
            badge="5.59%"
            onClick={() =>
              openDetail({
                type: "swe-national",
                title: "National Movement Detail",
                badge: "+5.59%",
                trend: "positive",
                rows: [
                  { label: "Movement Volume", value: "2,719,776 Mio" },
                  { label: "Moving Rate", value: "5.59%" },
                  { label: "Highest Region", value: "JABO" },
                  { label: "Top Destination", value: "KAB. BOGOR" },
                ],
                insight:
                  "Movement pattern shows increased mobility before peak holiday period.",
              })
            }
          />
          <SummaryItem
            icon={<Building2 className="w-4 h-4 text-white" />}
            title="Region Highest Movement"
            value="JABO - 666,814 User"
            onClick={() =>
              openDetail({
                type: "swe-region",
                title: "Region Highest Movement",
                rows: [
                  { label: "Region", value: "JABO" },
                  { label: "Users", value: "666,814" },
                  { label: "Share", value: "24.5%" },
                  { label: "Rank", value: "#1" },
                ],
                insight: "JABO leads regional movement during holiday window.",
              })
            }
          />
          <SummaryItem
            className="sm:col-span-2 xl:col-span-1"
            icon={<MapPin className="w-4 h-4 text-white" />}
            title="Top City Destination"
            multi={[
              "1. KAB. BOGOR - 62,541 User",
              "2. KAB. TANGERANG - 58,880 User",
            ]}
            onClick={() =>
              openDetail({
                type: "swe-destination",
                title: "Top City Destination",
                rows: [
                  { label: "#1 City", value: "KAB. BOGOR" },
                  { label: "#1 Users", value: "62,541" },
                  { label: "#2 City", value: "KAB. TANGERANG" },
                  { label: "#2 Users", value: "58,880" },
                ],
                insight: "Bogor and Tangerang dominate destination traffic.",
              })
            }
          />
        </div>
      </div>
    </DashboardCard>
  );
}

function ValueText({ value }: { value: string }) {
  // Match patterns like "JABO - 666,814 User" or "2,719,776 Mio"
  const dash = value.match(/^(.+?)\s+-\s+([\d.,]+)\s+(\w+)$/);
  if (dash) {
    const [, name, num, unit] = dash;
    return (
      <span className="text-[13px] leading-tight break-words">
        <span className="font-extrabold text-slate-800">{name}</span>
        <span className="text-slate-400"> - </span>
        <span className="font-extrabold text-brand-magenta">{num}</span>
        <span className="text-slate-500 font-medium"> {unit}</span>
      </span>
    );
  }
  const numUnit = value.match(/^([\d.,]+)\s+(\w+)$/);
  if (numUnit) {
    const [, num, unit] = numUnit;
    return (
      <span className="text-[13px] leading-tight break-words">
        <span className="font-extrabold text-brand-magenta">{num}</span>
        <span className="text-slate-500 font-medium"> {unit}</span>
      </span>
    );
  }
  return (
    <span className="text-[13px] font-extrabold leading-tight text-slate-800 break-words">
      {value}
    </span>
  );
}

function DestinationLine({ text }: { text: string }) {
  const m = text.match(/^(\d+\.)\s+(.+?)\s+-\s+([\d.,]+)\s+(\w+)$/);
  if (!m) {
    return (
      <div className="text-[11px] font-semibold leading-tight text-slate-700 break-words">
        {text}
      </div>
    );
  }
  const [, rank, name, value, unit] = m;
  return (
    <div className="text-[11px] leading-tight break-words">
      <span className="text-slate-400 font-semibold mr-1">{rank}</span>
      <span className="font-bold text-slate-800">{name}</span>
      <span className="text-slate-400"> - </span>
      <span className="font-extrabold text-brand-magenta">{value}</span>
      <span className="text-slate-500 font-medium"> {unit}</span>
    </div>
  );
}

function SummaryItem({
  icon,
  title,
  value,
  badge,
  multi,
  className = "",
  onClick,
}: {
  icon: ReactNode;
  title: string;
  value?: string;
  badge?: string;
  multi?: string[];
  className?: string;
  onClick?: () => void;
}) {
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
      className={`flex items-center gap-2.5 rounded-2xl bg-slate-50 px-2.5 py-2.5 text-left cursor-pointer hover:bg-slate-100 hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-brand-magenta/30 ${className}`}
    >
      <div className="w-8 h-8 rounded-full bg-brand-pink flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] leading-tight text-slate-500">{title}</div>
        {value && (
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <ValueText value={value} />
            {badge && <MetricBadge value={badge} suffix="" tone="green" />}
          </div>
        )}
        {multi && (
          <div className="mt-0.5 space-y-0.5">
            {multi.map((m) => (
              <DestinationLine key={m} text={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
