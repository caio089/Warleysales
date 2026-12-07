import Link from "next/link";
import { Sparkles } from "lucide-react";
import { generateModuleInsight, type ModuleFact } from "@/modules/insights/module-insight";

export async function ModuleInsight({ moduleName, facts, sourceHref }: {
  moduleName: string;
  facts: ModuleFact[];
  sourceHref: string;
}) {
  const insight = await generateModuleInsight(moduleName, facts);
  return (
    <section aria-label={`Resumo de ${moduleName}`} className="surface-card mb-5 space-y-2.5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Sparkles className="size-4 shrink-0 text-highlight" aria-hidden />
          <h2 className="text-sm font-semibold text-primary">{insight.generatedByAi ? "Insight de IA" : "Resumo operacional"}</h2>
          <span className="text-xs text-muted-foreground">· {moduleName}</span>
        </div>
        <Link href={sourceHref} className="shrink-0 text-xs font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-primary hover:underline">
          Fonte: dados desta visão geral
        </Link>
      </div>
      <p className="text-sm font-medium leading-snug text-foreground">{insight.headline}</p>
      {insight.generatedByAi && insight.bullets.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {insight.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
        </ul>
      ) : null}
      <div className="flex flex-wrap gap-1.5" aria-label="Indicadores usados no resumo">
        {facts.map((fact) => (
          <span key={fact.label} className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-secondary/40 px-2.5 py-0.5 text-xs text-muted-foreground">
            {fact.label}: <strong className="tabular-nums text-foreground">{fact.value}</strong>
          </span>
        ))}
      </div>
    </section>
  );
}

export function ModuleInsightFallback() {
  return <div className="surface-card mb-5 h-24 animate-pulse" aria-label="Carregando resumo operacional" />;
}
