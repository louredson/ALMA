"use client";

import { cn } from "@/lib/utils";

export function ChartWrapper({
  children,
  className,
  height = 280,
}: {
  children: React.ReactNode;
  className?: string;
  height?: number;
}) {
  return (
    <div className={cn("w-full min-h-[200px]", className)} style={{ height, minHeight: height }}>
      {children}
    </div>
  );
}
