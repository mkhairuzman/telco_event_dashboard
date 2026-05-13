import { useState, useRef } from "react";
import DashboardCard from "./DashboardCard";
import MetricBadge from "./MetricBadge";
import { topApplications, AppRow } from "../data";
import { useDashboard } from "../context/DashboardContext";

const CATEGORIES: Record<string, string> = {
  TikTok: "Social Video",
  Facebook: "Social",
  WhatsApp: "Messaging",
  YouTube: "Video",
  Instagram: "Social",
  "Google Play": "Marketplace",
  Shopee: "Marketplace",
  "Mobile Legends": "Game",
  Telegram: "Messaging",
  Roblox: "Game",
};

export default function TopApplicationCard({ dimmed }: { dimmed?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const { openDetail } = useDashboard();
  return (
    <DashboardCard
      title="Top Application"
      right={<span className="text-brand-magenta font-bold">Based on Volume</span>}
      dimmed={dimmed}
      className="flex flex-col h-full"
      bodyClass="flex flex-col flex-1"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 flex-1 auto-rows-fr">
        {topApplications.map((a) => (
          <AppCardRow
            key={a.rank}
            app={a}
            selected={selected === a.rank}
            onSelect={() => {
              setSelected(a.rank);
              openDetail({
                type: "application",
                title: `${a.name} Traffic Detail`,
                badge: `${a.pct === 0 ? "0" : a.pct.toFixed(2)}%`,
                trend: a.pct > 0 ? "positive" : a.pct < 0 ? "negative" : "neutral",
                rows: [
                  { label: "Application", value: a.name },
                  { label: "Rank", value: `#${a.rank}` },
                  { label: "Traffic Volume", value: `${a.value.toLocaleString("en-US", { minimumFractionDigits: 2 })} TB` },
                  { label: "Delta", value: `${a.delta > 0 ? "+" : ""}${a.delta} TB` },
                  { label: "Change %", value: `${a.pct}%` },
                  { label: "Category", value: CATEGORIES[a.name] ?? "App" },
                ],
                insight:
                  "Application traffic remains one of the largest contributors by volume.",
              });
            }}
          />
        ))}
      </div>
      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700">
          Most Increasing App Based on Traffic
        </span>
        <span className="text-[11px] font-extrabold text-brand-magenta">
          GOOGLEPLAY <span className="text-emerald-600">0.04% (18 TB)</span>
        </span>
      </div>
    </DashboardCard>
  );
}

function AppCardRow({
  app,
  selected,
  onSelect,
}: {
  app: AppRow;
  selected: boolean;
  onSelect: () => void;
}) {
  const tone =
    app.pct > 0 ? "green" : app.pct < 0 ? "orange" : "grey";
  return (
    <button
      type="button"
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`flex items-center gap-2 rounded-xl px-2.5 py-2 min-h-[60px] text-left transition-all border ${
        selected
          ? "border-brand-magenta bg-pink-50/40"
          : "border-slate-100 hover:border-slate-200 bg-white"
      }`}
    >
      <span className="text-xs font-bold text-slate-500 w-4 shrink-0">
        {app.rank}.
      </span>
      <AppLogo app={app} />
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-slate-800 truncate">
          {app.value.toLocaleString("en-US", { minimumFractionDigits: 2 })} TB
        </div>
        <div className="text-[10px] text-slate-500">
          {app.delta > 0 ? "+" : ""}
          {app.delta} TB
        </div>
      </div>
      <MetricBadge
        value={app.pct === 0 ? "0" : app.pct.toFixed(2)}
        tone={tone}
      />
    </button>
  );
}

function AppLogo({ app }: { app: AppRow }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  return (
    <span
      className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 overflow-hidden"
      aria-label={`${app.name} logo`}
    >
      {!failed ? (
        <img
          ref={ref}
          src={app.logo}
          alt={`${app.name} logo`}
          className="h-7 w-7 object-contain"
          onError={() => setFailed(true)}
          loading="lazy"
        />
      ) : (
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
          style={{ background: app.color }}
        >
          {app.initial}
        </span>
      )}
    </span>
  );
}
