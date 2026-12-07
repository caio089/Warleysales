"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FlowActionLink, FlowNextStep } from "@/modules/processes/domain/flow-next-step";

const TONE_CLASSES: Record<FlowNextStep["tone"], string> = {
  info: "border-primary/25 bg-primary/5",
  warning: "border-amber-500/35 bg-amber-500/10",
  success: "border-emerald-500/35 bg-emerald-500/10",
  danger: "border-destructive/35 bg-destructive/10",
};

const EYEBROW_CLASSES: Record<FlowNextStep["tone"], string> = {
  info: "text-primary",
  warning: "text-amber-800 dark:text-amber-300",
  success: "text-emerald-800 dark:text-emerald-300",
  danger: "text-destructive",
};

function ActionControl({
  action,
  primary,
  onSelectTab,
}: {
  action: FlowActionLink;
  primary: boolean;
  onSelectTab?: (tab: NonNullable<FlowActionLink["tab"]>) => void;
}) {
  const variant = primary ? "default" : "outline";
  if (action.tab && onSelectTab) {
    return (
      <Button
        type="button"
        size="sm"
        variant={variant}
        onClick={() => onSelectTab(action.tab!)}
        className="gap-1.5"
      >
        <span>{action.label}</span>
        {primary ? <ArrowRight className="size-3.5" aria-hidden="true" /> : null}
      </Button>
    );
  }
  const href = action.href ?? (action.tab ? `?aba=${action.tab}` : "#");
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size: "sm" }), "gap-1.5")}>
      <span>{action.label}</span>
      {primary ? <ArrowRight className="size-3.5" aria-hidden="true" /> : null}
    </Link>
  );
}

/**
 * Banner contextual de "Próximo passo no fluxo" ponta a ponta:
 * Solicitação → Aprovação → Documentos → Sessão pública → Ata/Contrato → Formalização → Estoque.
 */
export function FlowNextStepBanner({
  nextStep,
  onSelectTab,
}: {
  nextStep: FlowNextStep;
  onSelectTab?: (tab: NonNullable<FlowActionLink["tab"]>) => void;
}) {
  return (
    <section
      aria-label="Próximo passo no fluxo"
      className={cn("rounded-2xl border p-4 sm:p-5", TONE_CLASSES[nextStep.tone])}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-1">
          <p
            className={cn(
              "inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase",
              EYEBROW_CLASSES[nextStep.tone],
            )}
          >
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Próximo passo no fluxo · {nextStep.eyebrow}</span>
          </p>
          <h2 className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {nextStep.title}
          </h2>
          <p className="text-sm text-muted-foreground">{nextStep.description}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {nextStep.primaryAction ? (
            <ActionControl action={nextStep.primaryAction} primary onSelectTab={onSelectTab} />
          ) : null}
          {nextStep.secondaryAction ? (
            <ActionControl action={nextStep.secondaryAction} primary={false} onSelectTab={onSelectTab} />
          ) : null}
        </div>
      </div>

      <ol
        aria-label="Etapas do fluxo completo"
        className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border/50 pt-3 text-xs"
      >
        {nextStep.steps.map((step, index) => (
          <li
            key={step.key}
            className={cn(
              "inline-flex items-center gap-1",
              step.state === "done"
                ? "font-medium text-emerald-700 dark:text-emerald-400"
                : step.state === "current"
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground",
            )}
          >
            {step.state === "done" ? (
              <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Circle
                className={cn("size-3 shrink-0", step.state === "current" && "fill-primary text-primary")}
                aria-hidden="true"
              />
            )}
            <span>
              {index + 1}. {step.label}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
