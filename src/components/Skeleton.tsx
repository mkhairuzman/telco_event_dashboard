export default function Skeleton() {
  return (
    <div className="p-4 md:p-6 space-y-4 animate-pulse">
      <div className="h-14 bg-slate-200 rounded-2xl" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="h-64 bg-slate-200 rounded-2xl lg:col-span-7" />
        <div className="h-64 bg-slate-200 rounded-2xl lg:col-span-5" />
        <div className="h-72 bg-slate-200 rounded-2xl lg:col-span-7" />
        <div className="h-72 bg-slate-200 rounded-2xl lg:col-span-5" />
      </div>
    </div>
  );
}
