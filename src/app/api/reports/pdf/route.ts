import { operationalReportPdf } from "@/modules/reports/pdf";
import { generateExecutivePdfInsights } from "@/modules/reports/detailed-insights";
import { resolveReportBranding } from "@/modules/reports/pdf-charts";
import { demoCouncilIds, hasOperationalData, savingsForExport } from "@/modules/reports/export-data";
import { getServices } from "@/server/runtime";
import { getSession } from "@/server/session";
import { toFortalezaDate } from "@/shared/lib/time";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function branding() {
  return resolveReportBranding();
}

function download(pdf: Uint8Array, name: string) {
  return new Response(pdf as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET(request: Request) {
  const session = await getSession();
  if (session.status !== "authenticated") return Response.json({ error: "Entre novamente para gerar o relatório." }, { status: 401 });
  const services = getServices();
  if (!services) return Response.json({ error: "Relatórios indisponíveis." }, { status: 503 });
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind") ?? "operational";
  const councilId = params.get("councilId") || undefined;
  if (councilId && !UUID.test(councilId)) return Response.json({ error: "Órgão inválido." }, { status: 400 });
  const councils = await services.councils.list(session.actor);
  if (!councils.ok) return Response.json({ error: councils.message }, { status: councils.code === "FORBIDDEN" ? 403 : 400 });
  const councilLabel = councils.ok && councilId ? councils.data.find((c) => c.id === councilId)?.acronym : undefined;
  if (councilId && !councilLabel) return Response.json({ error: "Órgão não encontrado ou sem acesso." }, { status: 404 });
  const context = {
    branding: branding(), issuedAt: new Date(), issuedBy: session.displayName || "Usuário autenticado",
    scopeLabel: councilLabel ? `Órgão ${councilLabel}` : "Todos os órgãos autorizados",
  };

  if (kind === "operational") {
    const excludedIds = demoCouncilIds(councils.data);
    const [summary, formalizations] = await Promise.all([
      services.reports.operationalSummary(session.actor, { councilId, excludeCouncilIds: excludedIds }),
      services.formalizations.listHomologated(session.actor, councilId),
    ]);
    if (!summary.ok) return Response.json({ error: summary.message }, { status: summary.code === "FORBIDDEN" ? 403 : 400 });
    if (!formalizations.ok) return Response.json({ error: formalizations.message }, { status: formalizations.code === "FORBIDDEN" ? 403 : 400 });
    const officialFormalizations = formalizations.data.filter((item) => !excludedIds.includes(item.councilId));
    const mayPreview = params.get("mode") !== "official" && excludedIds.length > 0 && !hasOperationalData(summary.data, officialFormalizations.length);
    const candidate = mayPreview ? await services.reports.operationalSummary(session.actor, { councilId }) : summary;
    if (!candidate.ok) return Response.json({ error: candidate.message }, { status: candidate.code === "FORBIDDEN" ? 403 : 400 });
    const preview = mayPreview && hasOperationalData(candidate.data, formalizations.data.length);
    const savings = savingsForExport(preview ? formalizations.data : officialFormalizations);
    const reportData = preview ? candidate.data : summary.data;
    const insights = await generateExecutivePdfInsights({
      title: "Relatório de Indicadores Operacionais",
      filters: [context.scopeLabel],
      summary: `${reportData.processes.total} processo(s) e ${reportData.contracts.total + reportData.atas.total} contratos/atas analisados.`,
      indicators: [
        { label: "Processos", value: String(reportData.processes.total) },
        { label: "Concluídos", value: String(reportData.processes.completed) },
        { label: "Estoque crítico", value: String(reportData.stock.critical) },
        { label: "Contratos vencendo (30d)", value: String(reportData.contracts.expiring30) },
      ],
      columns: ["Indicador", "Valor"],
      rows: [
        ["Processos", String(reportData.processes.total)],
        ["Estoque crítico", String(reportData.stock.critical)],
        ["Contratos vencendo", String(reportData.contracts.expiring30)],
      ],
      limitations: [],
    }, []);
    const pdf = await operationalReportPdf(reportData, savings, { ...context, demoPreview: preview, insights });
    return download(pdf, `relatorio-operacional-${toFortalezaDate(new Date())}.pdf`);
  }

  return Response.json({ error: "Tipo de relatório inválido." }, { status: 400 });
}
