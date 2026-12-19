'use client';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950">
      <div className="relative flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          {/* Outer Ring */}
          <div className="h-16 w-16 animate-spin rounded-full border-2 border-emerald-500/20 border-t-emerald-500" />
          {/* Inner Reverse Ring */}
          <div
            className="absolute inset-2 animate-spin rounded-full border-2 border-emerald-400/20 border-b-emerald-400"
            style={{ animationDirection: 'reverse', animationDuration: '1.2s' }}
          />
          {/* Center Dot */}
          <div className="absolute inset-0 m-auto h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
        </div>
        <p className="text-[11px] font-semibold tracking-widest uppercase text-slate-400">
          The Maple Landscaping LLC
        </p>
      </div>
    </div>
  );
}