import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function riskColor(level: "low" | "medium" | "high" | "critical") {
  const map = {
    low: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
    medium: "text-amber-600 bg-amber-500/10 border-amber-500/20",
    high: "text-orange-600 bg-orange-500/10 border-orange-500/20",
    critical: "text-red-600 bg-red-500/10 border-red-500/20",
  };
  return map[level];
}

export function riskLabel(level: "low" | "medium" | "high" | "critical") {
  const map = {
    low: "Baixo",
    medium: "Moderado",
    high: "Alto",
    critical: "Crítico",
  };
  return map[level];
}
