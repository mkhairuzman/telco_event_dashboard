import { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import type { FilterKey } from "./FilterTabs";
import CalendarPopover from "./CalendarPopover";
import RefreshButton from "./RefreshButton";

interface Props {
  filter: FilterKey;
  onFilterChange: (k: FilterKey) => void;
  date: string; // dd-mm-yyyy
  onDateChange: (d: string) => void;
}

const tabs: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "traffic", label: "Traffic" },
  { key: "movement", label: "Movement" },
  { key: "application", label: "Application" },
];

const MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
];

function fmt(d: string) {
  const [dd, mm, yyyy] = d.split("-");
  const m = MONTHS[parseInt(mm, 10) - 1] ?? mm;
  return `${parseInt(dd, 10)} ${m} ${yyyy}`;
}

export default function DashboardControls({
  filter,
  onFilterChange,
  date,
  onDateChange,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-3 md:px-4 mt-3">
      <div className="rounded-2xl bg-white border border-slate-200/70 shadow-card px-3 py-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        {/* Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Section filter"
          className="bg-slate-100/80 rounded-full p-1 inline-flex overflow-x-auto no-scrollbar"
        >
          {tabs.map((t) => {
            const active = filter === t.key;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(t.key)}
                className={`px-3 md:px-4 py-1.5 text-[11px] md:text-xs font-semibold rounded-full transition-all whitespace-nowrap ${
                  active
                    ? "bg-gradient-to-r from-brand-blue to-brand-magenta text-white shadow"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
        <RefreshButton />
        {/* Date Selector */}
        <div className="relative">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="group flex items-center gap-3 rounded-2xl bg-white border border-slate-200 px-2.5 py-1.5 hover:shadow-md hover:border-brand-magenta/60 focus:outline-none focus:ring-2 focus:ring-brand-magenta/30 transition-all"
          >
            <span className="w-8 h-8 rounded-xl bg-pink-50 text-brand-magenta flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
                Selected Date
              </span>
              <span className="block text-xs md:text-sm font-bold text-slate-800">
                {fmt(date)}
              </span>
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 group-hover:text-brand-magenta transition-all ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
          {open && (
            <CalendarPopover
              initialDate={date}
              onClose={() => setOpen(false)}
              onConfirm={(d) => onDateChange(d)}
            />
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
