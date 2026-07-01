export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed left-1/2 top-24 z-[60] -translate-x-1/2">
      <div className="animate-toast glass-panel-strong flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[color:var(--ink)] shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4 w-4 text-[color:var(--success)]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
        </svg>
        {message}
      </div>
    </div>
  );
}
