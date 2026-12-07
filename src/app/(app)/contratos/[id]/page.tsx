import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { linkContractProcessFormAction } from "@/modules/contracts/actions";
import { loadScreen } from "@/server/screen";
import { ok } from "@/shared/lib/result";
import { can } from "@/shared/lib/authz/policy";
import { LoadingState } from "@/shared/ui/feedback-states";
import { LinkAtaToProcessForm, LinkProcessForm } from "@/shared/ui/forms/link-process-form";
import { KpiCard } from "@/shared/ui/kpi-card";
import { PageHeader } from "@/shared/ui/page-header";
import { ProgressBar } from "@/shared/ui/progress-bar";
import { Screen } from "@/shared/ui/screen";
import { SimpleTable } from "@/shared/ui/simple-table";
import { StatusBadge } from "@/shared/ui/status-badge";
import { REQUEST_STATUS, presentationOf } from "@/shared/ui/status-presentation";
import { formatCurrency } from "@/shared/lib/format";
import { toFortalezaDate } from "@/shared/lib/time";
import { AmendmentForm } from "./amendment-form";
import { CloseContractForm } from "./close-contract-form";

export const metadata: Metadata = { title: "Contrato" };

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await loadScreen(async ({ services, actor }) => {
    const [view, processes, atas, requests] = await Promise.all([
      services.contracts.get(actor, id),
      services.processes.list(actor),
      services.atas.list(actor),
      services.purchases.list(actor),
    ]);
    if (!view.ok) return view;
    if (!processes.ok) return processes;
    if (!atas.ok) return atas;
    if (!requests.ok) return requests;
    const councilId = view.data.contract.councilId;
    const processId = view.data.contract.processId ?? null;
    const formalization = processId
      ? await services.formalizations.getByProcess(actor, processId)
      : ok(null);
    if (!formalization.ok) return formalization;

    const relatedRequests = processId
      ? requests.data
          .filter((item) => item.processId === processId && item.councilId === councilId)
          .map((item) => ({
            id: item.id,
            title: item.title,
            status: item.status,
            requested: item.items.reduce((sum, row) => sum + row.quantity, 0),
            received: item.items.reduce((sum, row) => sum + row.receivedTotal, 0),
          }))
      : [];

    return ok({
      view: view.data,
      canManage: can(actor, "contract.manage", councilId),
      canReceive: can(actor, "stock.move", councilId),
      processes: processes.data
        .filter((item) => item.process.councilId === councilId)
        .map((item) => ({ value: item.process.id, label: `${item.process.number} — ${item.process.title}` })),
      processHref: processId ? `/processos/${processId}` : null,
      processContractingHref: processId ? `/processos/${processId}?aba=contratacao` : null,
      processLabel: processes.data.find((item) => item.process.id === processId)?.process.number ?? null,
      formalizationStatus: formalization.data?.status ?? null,
      relatedRequests,
      relatedAtas: processId
        ? atas.data
          .filter((item) => item.ata.processId === processId)
          .map((item) => ({ id: item.ata.id, label: item.ata.number }))
        : [],
      councilAtas: atas.data
        .filter((item) => item.ata.councilId === councilId)
        .map((item) => ({ value: item.ata.id, label: item.ata.number })),
    });
  });
  return (
    <Screen result={result}>
      {({
        view,
        canManage,
        canReceive,
        processes,
        processHref,
        processContractingHref,
        processLabel,
        formalizationStatus,
        relatedRequests,
        relatedAtas,
        councilAtas,
      }) => (
        <>
          <PageHeader eyebrow="Acompanhamento · Contratos" backHref="/contratos" returnToPath="/contratos" backLabel="Todos os contratos" title={`Contrato ${view.contract.number}`} description={view.contract.object} />
          <section className="surface-card mb-4 max-w-lg space-y-3 p-4">
            <p className="text-sm">Situação administrativa: {view.status === "encerrado" && view.contract.closedAt ? `Encerrado em ${toFortalezaDate(view.contract.closedAt)} por ${view.contract.closedBy}` : "Sem encerramento registrado"}</p>
            {canManage && !view.contract.closedAt ? <CloseContractForm contractId={view.contract.id} /> : null}
          </section>
          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <section aria-label="Processo e atas" className="surface-card space-y-4 p-6">
              <div>
                <h2 className="font-heading text-lg font-medium tracking-tight text-primary">Processo vinculado</h2>
                <p className="text-sm text-muted-foreground">
                  {processHref && processLabel ? <Link href={processHref} className="font-medium text-primary underline-offset-4 hover:underline">Processo {processLabel}</Link> : "Nenhum processo vinculado."}
                  {relatedAtas.length > 0 ? " Atas deste processo: " : null}
                  {relatedAtas.map((ata, index) => (
                    <span key={ata.id}>
                      {index > 0 ? ", " : null}
                      <Link href={`/atas/${ata.id}`} className="font-medium text-primary underline-offset-4 hover:underline">{ata.label}</Link>
                    </span>
                  ))}
                </p>
              </div>
              {canManage ? (
                <LinkProcessForm action={linkContractProcessFormAction} entityIdName="contractId" entityId={view.contract.id} processes={processes} current={view.contract.processId ?? null} />
              ) : null}
              {canManage && view.contract.processId ? (
                <div className="space-y-3 border-t border-border/70 pt-4">
                  <h3 className="text-sm font-medium">Vincular uma ata a este processo</h3>
                  {councilAtas.length > 0 ? (
                    <LinkAtaToProcessForm processId={view.contract.processId} atas={councilAtas} />
                  ) : (
                    <p className="text-sm text-muted-foreground">Nenhuma ata deste órgão para vincular.</p>
                  )}
                </div>
              ) : null}
            </section>

            <section aria-label="Recebimento e estoque" className="surface-card flex flex-col justify-between space-y-4 p-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-lg font-medium tracking-tight text-primary">Recebimento e estoque</h2>
                  {formalizationStatus === "homologado" ? (
                    <StatusBadge label="Formalização homologada" tone="success" />
                  ) : processContractingHref ? (
                    <StatusBadge label="Formalização pendente" tone="warning" />
                  ) : null}
                </div>
                {relatedRequests.length > 0 ? (
                  <ul className="space-y-2.5">
                    {relatedRequests.map((req) => {
                      const reqStatus = presentationOf(REQUEST_STATUS, req.status);
                      const readyToReceive =
                        canReceive && ["aprovada", "em_atendimento", "parcialmente_atendida"].includes(req.status);
                      return (
                        <li
                          key={req.id}
                          className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/20 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link href={`/solicitacoes/${req.id}`} className="truncate text-sm font-semibold text-foreground hover:text-primary hover:underline">
                                {req.title}
                              </Link>
                              <StatusBadge label={reqStatus.label} tone={reqStatus.tone} />
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Recebido: {req.received} de {req.requested} unidade(s)
                            </p>
                          </div>
                          <Link
                            href={readyToReceive ? `/solicitacoes/${req.id}#recebimento` : `/solicitacoes/${req.id}`}
                            className={buttonVariants({ variant: readyToReceive ? "default" : "outline", size: "sm" })}
                          >
                            {readyToReceive ? "Registrar recebimento" : "Abrir solicitação"}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {view.contract.processId
                      ? "Nenhuma solicitação de compra vinculada a este processo para recebimento."
                      : "Vincule este contrato a um processo administrativo para acompanhar entregas e dar entrada no estoque."}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                {processContractingHref ? (
                  <Link href={processContractingHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
                    Abrir contratação no processo
                  </Link>
                ) : null}
                <Link href="/estoque" className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Consultar estoque
                </Link>
              </div>
            </section>
          </div>
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <KpiCard label="Dias restantes" value={view.remainingDays} hint={view.status === "vencido" ? "Contrato vencido" : undefined} />
              <KpiCard label="Valor vigente" value={formatCurrency(view.terms.value)} />
              <section className="surface-card p-5"><p className="mb-2 text-[0.7rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Vigência decorrida</p><ProgressBar value={view.elapsedPercent} label="Vigência decorrida" /></section>
            </div>
            <section aria-labelledby="aditivos"><h2 id="aditivos" className="mb-2 text-base font-semibold">Histórico de aditivos</h2>
              <SimpleTable
                caption="Aditivos do contrato"
                rows={view.contract.amendments.map((a) => ({ id: String(a.sequence), sequence: a.sequence, signedAt: a.signedAt, reason: a.reason, previousEnd: a.previous.endDate, nextEnd: a.next.endDate, previousValue: a.previous.value, nextValue: a.next.value }))}
                columns={[{ key: "sequence", header: "Nº", kind: "number" }, { key: "signedAt", header: "Assinado em", kind: "date" }, { key: "reason", header: "Justificativa" }, { key: "previousEnd", header: "Fim anterior", kind: "date" }, { key: "nextEnd", header: "Novo fim", kind: "date" }, { key: "previousValue", header: "Valor anterior", kind: "currency" }, { key: "nextValue", header: "Novo valor", kind: "currency" }]}
                emptyTitle="Sem aditivos"
                emptyDescription="Os termos originais continuam vigentes."
              />
            </section>
            {canManage ? <section aria-labelledby="novo-aditivo" className="surface-card max-w-lg p-6"><h2 id="novo-aditivo" className="mb-4 font-heading text-lg font-medium tracking-tight text-primary">Registrar aditivo</h2><AmendmentForm contractId={view.contract.id} /></section> : null}
          </div>
        </>
      )}
    </Screen>
  );
}

export default function ContractPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<LoadingState />}><Content params={params} /></Suspense>;
}
