"use client";

import { heatmapData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const hours = ["Manhã", "Tarde", "Noite", "Madrugada"];
const keys = ["h1", "h2", "h3", "h4"] as const;

function intensity(value: number) {
  if (value === 0) return "bg-[var(--muted)]";
  if (value === 1) return "bg-violet-200 dark:bg-violet-900/40";
  if (value === 2) return "bg-violet-400/60 dark:bg-violet-700/60";
  return "bg-violet-600 dark:bg-violet-500";
}

export function StudyHeatmap() {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-[48px_repeat(7,1fr)] gap-1 text-xs text-[var(--muted-foreground)]">
        <div />
        {heatmapData.map((d) => (
          <div key={d.day} className="text-center font-medium">
            {d.day}
          </div>
        ))}
      </div>
      {keys.map((key, rowIdx) => (
        <div key={key} className="grid grid-cols-[48px_repeat(7,1fr)] gap-1">
          <div className="flex items-center text-xs text-[var(--muted-foreground)]">{hours[rowIdx]}</div>
          {heatmapData.map((d) => (
            <div
              key={`${d.day}-${key}`}
              className={cn("aspect-square rounded-md transition-transform hover:scale-110", intensity(d[key]))}
              title={`${d[key]}h de estudo`}
            />
          ))}
        </div>
      ))}
      <div className="flex items-center justify-end gap-2 pt-2 text-xs text-[var(--muted-foreground)]">
        <span>Menos</span>
        {[0, 1, 2, 3].map((v) => (
          <div key={v} className={cn("h-3 w-3 rounded-sm", intensity(v))} />
        ))}
        <span>Mais</span>
      </div>
    </div>
  );
}
