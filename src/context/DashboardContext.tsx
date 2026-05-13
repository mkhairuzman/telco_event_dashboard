import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface DetailRow {
  label: string;
  value: string;
}
export interface Detail {
  type: string;
  title: string;
  badge?: string;
  trend?: "positive" | "negative" | "neutral";
  rows: DetailRow[];
  insight?: string;
}

interface Ctx {
  refreshing: boolean;
  refresh: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  detail: Detail | null;
  openDetail: (d: Detail) => void;
  closeDetail: () => void;
}

const DashboardContext = createContext<Ctx | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const refresh = useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setToast("Dashboard data refreshed");
    }, 1000);
  }, [refreshing]);

  const openDetail = useCallback((d: Detail) => setDetail(d), []);
  const closeDetail = useCallback(() => setDetail(null), []);

  const value = useMemo(
    () => ({
      refreshing,
      refresh,
      toast,
      showToast,
      detail,
      openDetail,
      closeDetail,
    }),
    [refreshing, refresh, toast, showToast, detail, openDetail, closeDetail]
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const v = useContext(DashboardContext);
  if (!v) throw new Error("useDashboard must be used within DashboardProvider");
  return v;
}
