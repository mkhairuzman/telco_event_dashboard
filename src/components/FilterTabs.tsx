export type FilterKey = "all" | "traffic" | "movement" | "application";

interface Props {
  value: FilterKey;
  onChange: (k: FilterKey) => void;
}
const tabs: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "traffic", label: "Traffic" },
  { key: "movement", label: "Movement" },
  { key: "application", label: "Application" },
];

export default function FilterTabs({ value, onChange }: Props) {
  return (
    <div className="inline-flex bg-white rounded-full p-1 shadow-card border border-slate-100">
      {tabs.map((t) => {
        const active = value === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all ${
              active
                ? "bg-brand-gradient text-white shadow"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
