import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";

interface Props {
  initialDate: string; // dd-mm-yyyy
  onClose: () => void;
  onConfirm: (d: string) => void;
}

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAY_LABELS = ["SUN","MON","TUE","WED","THU","FRI","SAT"];

function parse(d: string): Date {
  const [dd, mm, yyyy] = d.split("-").map(Number);
  return new Date(yyyy, mm - 1, dd);
}
function fmtOut(d: Date) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}-${mm}-${d.getFullYear()}`;
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function addDays(d: Date, n: number) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}
function startOfWeek(d: Date) {
  const c = new Date(d);
  c.setDate(c.getDate() - c.getDay());
  return c;
}
function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

const SHORTCUTS = [
  "Today","Tomorrow","Yesterday","This Week","Last Week","This Month","Last Month",
] as const;
type Shortcut = (typeof SHORTCUTS)[number];

function applyShortcut(s: Shortcut): Date {
  const today = new Date();
  switch (s) {
    case "Today": return today;
    case "Tomorrow": return addDays(today, 1);
    case "Yesterday": return addDays(today, -1);
    case "This Week": return startOfWeek(today);
    case "Last Week": return addDays(startOfWeek(today), -7);
    case "This Month": return startOfMonth(today);
    case "Last Month": return new Date(today.getFullYear(), today.getMonth() - 1, 1);
  }
}

export default function CalendarPopover({
  initialDate,
  onClose,
  onConfirm,
}: Props) {
  const init = parse(initialDate);
  const [view, setView] = useState<Date>(startOfMonth(init));
  const [selected, setSelected] = useState<Date | null>(init);
  const [activeShortcut, setActiveShortcut] = useState<Shortcut | null>(null);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(57);
  const [ampm, setAmpm] = useState<"AM" | "PM">("PM");
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const grid = useMemo(() => {
    const first = startOfMonth(view);
    const start = startOfWeek(first);
    const cells: Date[] = [];
    for (let i = 0; i < 42; i++) cells.push(addDays(start, i));
    return cells;
  }, [view]);

  const pickShortcut = (s: Shortcut) => {
    const d = applyShortcut(s);
    setActiveShortcut(s);
    setSelected(d);
    setView(startOfMonth(d));
  };

  const stepHour = (n: number) =>
    setHour((h) => {
      const v = h + n;
      if (v < 1) return 12;
      if (v > 12) return 1;
      return v;
    });
  const stepMinute = (n: number) =>
    setMinute((m) => (m + n + 60) % 60);

  return (
    <div
      ref={popRef}
      role="dialog"
      aria-label="Date picker"
      className="absolute right-0 top-full mt-2 z-50 w-[92vw] sm:w-[420px] bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Shortcuts */}
        <aside className="sm:w-32 shrink-0 border-b sm:border-b-0 sm:border-r border-slate-100 p-3 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
          {SHORTCUTS.map((s) => {
            const active = activeShortcut === s;
            return (
              <button
                key={s}
                onClick={() => pickShortcut(s)}
                className={`text-[12px] text-left px-2 py-1.5 rounded-md whitespace-nowrap transition-colors ${
                  active
                    ? "bg-violet-100 text-violet-700 font-semibold"
                    : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                }`}
              >
                {s}
              </button>
            );
          })}
        </aside>

        {/* Calendar + Time */}
        <div className="flex-1 p-3">
          {/* Header */}
          <div className="flex items-center justify-between px-1 mb-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
              className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-500"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-sm font-bold text-slate-800">
              {MONTHS[view.getMonth()]} {view.getFullYear()}
            </div>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
              className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-500"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day labels */}
          <div className="grid grid-cols-7 text-[9px] font-bold tracking-wider text-slate-400 mb-1">
            {DAY_LABELS.map((d) => (
              <div key={d} className="h-7 flex items-center justify-center">{d}</div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {grid.map((d, i) => {
              const inMonth = d.getMonth() === view.getMonth();
              const isSel = selected && sameDay(d, selected);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSelected(d);
                    setActiveShortcut(null);
                    if (!inMonth) setView(startOfMonth(d));
                  }}
                  className={`h-8 mx-auto w-8 rounded-md text-xs font-medium transition-colors ${
                    isSel
                      ? "bg-gradient-to-br from-brand-blue to-brand-magenta text-white shadow"
                      : inMonth
                      ? "text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                      : "text-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>

          {/* Time selector */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-center gap-3">
            <TimeSpinner value={String(hour).padStart(2, "0")} onUp={() => stepHour(1)} onDown={() => stepHour(-1)} />
            <span className="text-slate-400 font-bold">:</span>
            <TimeSpinner value={String(minute).padStart(2, "0")} onUp={() => stepMinute(1)} onDown={() => stepMinute(-1)} />
            <div className="inline-flex rounded-md overflow-hidden border border-slate-200 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setAmpm("AM")}
                className={`px-2.5 py-1 ${
                  ampm === "AM" ? "bg-gradient-to-br from-brand-blue to-brand-magenta text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                AM
              </button>
              <button
                type="button"
                onClick={() => setAmpm("PM")}
                className={`px-2.5 py-1 ${
                  ampm === "PM" ? "bg-gradient-to-br from-brand-blue to-brand-magenta text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                PM
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setActiveShortcut(null);
              }}
              className="text-xs font-semibold text-brand-magenta hover:opacity-80 px-2 py-1.5"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                if (selected) onConfirm(fmtOut(selected));
                onClose();
              }}
              className="text-xs font-bold text-white bg-gradient-to-r from-brand-blue to-brand-magenta px-4 py-1.5 rounded-lg shadow hover:shadow-md hover:opacity-95 transition-all"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeSpinner({
  value,
  onUp,
  onDown,
}: {
  value: string;
  onUp: () => void;
  onDown: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <button type="button" onClick={onUp} className="text-slate-400 hover:text-slate-700">
        <ChevronUp className="w-3.5 h-3.5" />
      </button>
      <span className="text-sm font-bold text-slate-800 w-7 text-center">{value}</span>
      <button type="button" onClick={onDown} className="text-slate-400 hover:text-slate-700">
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
