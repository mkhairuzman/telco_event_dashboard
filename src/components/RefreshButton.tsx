import { RefreshCw } from "lucide-react";
import { useDashboard } from "../context/DashboardContext";

export default function RefreshButton() {
  const { refresh, refreshing } = useDashboard();
  return (
    <button
      type="button"
      onClick={refresh}
      disabled={refreshing}
      aria-label="Refresh dashboard data"
      className="flex items-center gap-1.5 rounded-2xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:shadow-md hover:border-brand-magenta/60 focus:outline-none focus:ring-2 focus:ring-brand-magenta/30 transition-all disabled:opacity-70"
    >
      <RefreshCw
        className={`w-3.5 h-3.5 text-brand-magenta ${refreshing ? "animate-spin" : ""}`}
      />
      {refreshing ? "Refreshing..." : "Refresh Data"}
    </button>
  );
}
