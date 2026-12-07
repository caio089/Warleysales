import Link from "next/link";
import { CalendarClock, FolderArchive } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { FormalizationStatus } from "@/modules/formalizations/domain/formalization";
import { DOCUMENT_TYPES } from "@/modules/processes/domain/document-types";
import type { ProcessView } from "@/modules/processes/service";
import { formatDateOnly } from "@/shared/lib/time";
import { ProgressBar } from "@/shared/ui/progress-bar";
import { StatusBadge } from "@/shared/ui/status-badge";
import { COMPLETION_STATUS, PROCESS_STATUS, presentationOf } from "@/shared/ui/status-presentation";

export interface LinkedProcessCardProps {
  processView: ProcessView;
  linkedAtasCount?: number;
  linkedContractsCount?: number;
  formalizationStatus?: FormalizationStatus | null;
}

export function LinkedProcessCard({
  processView,
  linkedAtasCount = 0,
  linkedContractsCount = 0,
  formalizationStatus = null,
}: LinkedProcessCardProps) {
  const proc = processView.process;
  const procStatus = presentationOf(PROCESS_STATUS, proc.status);
  const procCompletion = presentationOf(COMPLETION_STATUS, processView.completion);
  const typesCount = proc.snapshot ? DOCUMENT_TYPES.length : processView.progress.validTypes.length;
  const docsComplete = processView.progress.isComplete;
  const targetHref = docsComplete ? `/processos/${proc.id}?aba=contratacao` : `/processos/${proc.id}?aba=documentos`;
  const targetLabel = docsComplete ? "Ir para Atas, contratos e formalização →" : "Anexar documentos do processo →";

  return (
    <section aria-label="Processo Administrativo Vinculado" className="surface-card p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <FolderArchive className="h-4 w-4 text-primary" />
            <span>Processo Administrativo Vinculado</span>
          </div>
          <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground">
            Processo {proc.number}
          </h2>
          {proc.title ? <p className="text-sm text-muted-foreground">{proc.title}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label={procStatus.label} tone={procStatus.tone} />
          <StatusBadge label={procCompletion.label} tone={procCompletion.tone} />
          <StatusBadge
            label={`${typesCount}/${DOCUMENT_TYPES.length} documentos anexados`}
            tone={docsComplete ? "success" : "warning"}
          />
          {formalizationStatus === "homologado" ? (
            <StatusBadge label="Homologado" tone="success" />
          ) : formalizationStatus === "aguardando_homologacao" ? (
            <StatusBadge label="Aguardando homologação" tone="warning" />
          ) : null}
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Progresso documental ({typesCount} de {DOCUMENT_TYPES.length} documentos)</span>
          <span>
            {linkedAtasCount} ata(s) · {linkedContractsCount} contrato(s)
          </span>
        </div>
        <ProgressBar value={processView.displayPercent} label="Progresso documental" />
      </div>

      {proc.publicSessionDate ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <CalendarClock className="size-3.5 text-primary" aria-hidden="true" />
            Sessão pública / pregão em <strong>{formatDateOnly(proc.publicSessionDate)}</strong>
          </span>
          <Link
            href={`/calendario?${new URLSearchParams({ dia: proc.publicSessionDate, orgao: proc.councilId }).toString()}`}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Ver no calendário →
          </Link>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-border/40 pt-4">
        <Link
          href={`/processos/${proc.id}`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Abrir pasta completa
        </Link>
        <Link
          href={targetHref}
          className={buttonVariants({ size: "sm" })}
        >
          {targetLabel}
        </Link>
      </div>
    </section>
  );
}
