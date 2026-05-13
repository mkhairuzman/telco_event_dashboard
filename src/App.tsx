import { useEffect, useState } from "react";
import HeaderBanner from "./components/HeaderBanner";
import DataTrafficCard from "./components/DataTrafficCard";
import VolteTrafficCard from "./components/VolteTrafficCard";
import TopCitiesCard from "./components/TopCitiesCard";
import SweMovementCard from "./components/SweMovementCard";
import PoiRouteCard from "./components/PoiRouteCard";
import TopApplicationCard from "./components/TopApplicationCard";
import Skeleton from "./components/Skeleton";
import DashboardControls from "./components/DashboardControls";
import DetailModal from "./components/DetailModal";
import Toast from "./components/Toast";
import { DashboardProvider, useDashboard } from "./context/DashboardContext";
import type { FilterKey } from "./components/FilterTabs";

function DashboardShell() {
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState("19-01-2026");
  const [filter, setFilter] = useState<FilterKey>("all");
  const { refreshing } = useDashboard();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const dim = (group: FilterKey) => filter !== "all" && filter !== group;

  if (loading)
    return (
      <div className="min-h-screen pt-2">
        <Skeleton />
      </div>
    );

  return (
    <div className="min-h-screen bg-bg">
      <HeaderBanner />
      <DashboardControls
        filter={filter}
        onFilterChange={setFilter}
        date={date}
        onDateChange={setDate}
      />

      <main
        className={`px-3 md:px-4 pb-4 mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:items-stretch ${
          refreshing ? "refreshing" : ""
        }`}
      >
        {/* Left main column */}
        <div className="lg:col-span-8 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:items-stretch">
            <div className="sm:col-span-2 min-w-0 flex">
              <DataTrafficCard dimmed={dim("traffic")} className="w-full" />
            </div>
            <div className="sm:col-span-1 flex flex-col gap-3 min-w-0">
              <VolteTrafficCard dimmed={dim("traffic")} />
              <TopCitiesCard dimmed={dim("traffic")} />
            </div>
          </div>

          <PoiRouteCard dimmed={dim("traffic")} />
        </div>

        {/* Right main column */}
        <div className="lg:col-span-4 flex flex-col gap-3 min-w-0">
          <SweMovementCard dimmed={dim("movement")} />
          <TopApplicationCard dimmed={dim("application")} />
        </div>
      </main>

      <DetailModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <DashboardShell />
    </DashboardProvider>
  );
}
