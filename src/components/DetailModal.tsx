import { useEffect } from "react";
import { X } from "lucide-react";
import { useDashboard } from "../context/DashboardContext";

export default function DetailModal() {
  const { detail, closeDetail } = useDashboard();

  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDetail();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [detail, closeDetail]);

  if (!detail) return null;

  const badgeCls =
    detail.trend === "positive"
      ? "bg-emerald-100 text-emerald-700"
      : detail.trend === "negative"
      ? "bg-orange-100 text-orange-600"
      : "bg-slate-100 text-slate-600";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={detail.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm animate-fadeIn"
      onClick={closeDetail}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-popIn"
      >
        <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-3 border-b border-slate-100">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-magenta text-white flex items-center justify-center font-extrabold shrink-0">
              {detail.title.charAt(0)}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm md:text-base font-extrabold text-slate-800 truncate">
                {detail.title}
              </h3>
              {detail.badge && (
                <span
                  className={`mt-1 inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md ${badgeCls}`}
                >
                  {detail.badge}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close detail modal"
            onClick={closeDetail}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-1.5 max-h-[60vh] overflow-y-auto">
          {detail.rows.map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between gap-3 py-1.5 border-b border-slate-50 last:border-0"
            >
              <span className="text-[12px] text-slate-500">{r.label}</span>
              <span className="text-[13px] font-bold text-slate-800 text-right">
                {r.value}
              </span>
            </div>
          ))}
          {detail.insight && (
            <div className="mt-3 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5 text-[12px] leading-snug text-slate-600">
              <span className="font-bold text-brand-magenta">Insight: </span>
              {detail.insight}
            </div>
          )}
        </div>

        <div className="px-5 pb-4 pt-1 flex justify-end">
          <button
            type="button"
            onClick={closeDetail}
            className="text-xs font-bold text-white bg-gradient-to-r from-brand-blue to-brand-magenta px-5 py-2 rounded-lg hover:opacity-95 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
