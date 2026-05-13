export default function HeaderBanner() {
  return (
    <div className="px-3 md:px-4 pt-3">
      <div className="relative rounded-2xl overflow-hidden bg-brand-gradient shadow-card">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative flex items-center justify-center py-2.5 md:py-3 px-4">
          <h1 className="text-white text-base md:text-xl font-extrabold tracking-wide text-center">
            Event Dashboard
          </h1>
        </div>
      </div>
    </div>
  );
}
