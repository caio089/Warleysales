import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  /** Valor já formatado; null/undefined exibe "—" (nunca inventa número). */
  value: string | number | null | undefined;
  hint?: ReactNode;
  icon?: ReactNode;
  href?: string;
  /** Aplica o realce no número (prazos, estoque crítico). */
  accent?: boolean;
}

export function KpiCard({ label, value, hint, icon, href, accent = false }: KpiCardProps) {
  const formatted = value ?? "—";
  const isLongValue = typeof formatted === "string" && formatted.length >= 12;

  const inner = (
    <>
      <div className="flex items-start justify-between gap-2.5">
        <span className="min-w-0 text-[0.7rem] font-semibold leading-snug tracking-wider text-muted-foreground uppercase">
          {label}
        </span>
        {icon ? (
          <div
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105",
              accent
                ? "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400"
                : "bg-secondary text-primary",
            )}
          >
            {icon}
          </div>
        ) : null}
      </div>
      <div className="mt-2.5 min-w-0 space-y-0.5">
        <p
          className={cn(
            "font-bold leading-tight tracking-tight tabular-nums text-foreground",
            isLongValue ? "text-lg sm:text-xl whitespace-nowrap" : "text-xl sm:text-2xl",
          )}
        >
          {formatted}
        </p>
        {hint ? (
          <p className="text-xs leading-snug text-muted-foreground">{hint}</p>
        ) : null}
      </div>
    </>
  );

  const className = cn(
    "kpi-card group flex h-full min-h-[6.75rem] min-w-0 flex-col justify-between rounded-2xl border border-border/80 border-l-4 bg-card p-4 shadow-xs transition-all",
    accent ? "border-l-amber-500" : "border-l-primary",
    href && "hover:border-primary/30 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={className}>
        {inner}
      </Link>
    );
  }

  return (
    <section aria-label={label} className={className}>
      {inner}
    </section>
  );
}
