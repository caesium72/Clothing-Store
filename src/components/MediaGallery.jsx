import { useState } from "react";
import MediaFrame from "./MediaFrame";

export default function MediaGallery({ media = [], seed, className = "" }) {
  const [active, setActive] = useState(0);
  const sorted = [...media].sort((a, b) => a.sort_order - b.sort_order);
  const current = sorted[active] ?? null;

  return (
    <div className={`flex h-full flex-col gap-3 ${className}`}>
      <div className="relative flex-1 overflow-hidden rounded-[1.5rem]">
        <MediaFrame media={current} seed={seed} className="h-full w-full" />
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-1 pb-1">
          {sorted.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setActive(i)}
              className={`h-14 w-11 shrink-0 overflow-hidden rounded-lg ring-2 transition-all ${
                i === active ? "ring-[color:var(--accent)]" : "ring-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <MediaFrame media={m} seed={`${seed}-${i}`} className="h-full w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
