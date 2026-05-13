import { CheckCircle2 } from "lucide-react";
import { useDashboard } from "../context/DashboardContext";

export default function Toast() {
  const { toast } = useDashboard();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[120] flex items-center gap-2 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl animate-popIn"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
      {toast}
    </div>
  );
}
