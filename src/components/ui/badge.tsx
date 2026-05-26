import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "purple" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variant === "default" && "bg-[var(--muted)] text-[var(--foreground)] border-transparent",
        variant === "success" && "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
        variant === "warning" && "bg-amber-500/10 text-amber-600 border-amber-500/20",
        variant === "danger" && "bg-red-500/10 text-red-600 border-red-500/20",
        variant === "purple" && "bg-violet-500/10 text-violet-600 border-violet-500/20",
        variant === "outline" && "border-[var(--border)] bg-transparent",
        className
      )}
      {...props}
    />
  );
}
