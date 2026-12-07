import { buildDetailedReport } from "@/modules/reports/detailed";
import { buildChartsForDetailedReport } from "@/modules/reports/detailed-charts";
import { generateExecutivePdfInsights } from "@/modules/reports/detailed-insights";
import { detailedReportPdf } from "@/modules/reports/detailed-pdf";
import { parseDetailedFilter } from "@/modules/reports/detailed-filter";
import { resolveReportBranding } from "@/modules/reports/pdf-charts";
import { getServices } from "@/server/runtime";
import { getSession } from "@/server/session";

export async function GET(request: Request) {
  const session = await getSession();
  if (session.status !== "authenticated") {
    return Response.json({ error: "Entre novamente para gerar o relatório." }, { status: 401 });
  }
  const services = getServices();
  if (!services) return Response.json({ error: "Relatórios indisponíveis." }, { status: 503 });

  const filter = parseDetailedFilter(Object.fromEntries(new URL(request.url).searchParams));
  const [result, councils] = await Promise.all([
    buildDetailedReport(services, session.actor, filter),
    services.councils.list(session.actor),
  ]);

  if (!result.ok) {
    const status = result.code === "FORBIDDEN" ? 403 : result.code === "NOT_FOUND" ? 404 : 400;
    return Response.json({ error: result.message }, { status });
  }

  const councilNames = councils.ok
    ? Object.fromEntries(councils.data.map((council) => [council.id, council.acronym]))
    : {};
  const scopeLabel = filter.councilId
    ? `Órgão ${councilNames[filter.councilId] ?? filter.councilId.slice(0, 8)}`
    : "Todos os órgãos autorizados";

  const charts = buildChartsForDetailedReport(result.data, councilNames);
  const insights = await generateExecutivePdfInsights(result.data, charts);

  const pdf = await detailedReportPdf(
    result.data,
    session.displayName || "Usuário autenticado",
    new Date(),
    {
      branding: resolveReportBranding(),
      scopeLabel,
      councilNames,
      charts,
      insights,
    },
  );

  const filename = `relatorio-${filter.kind}${filter.month ? `-${filter.month}` : ""}.pdf`;
  return new Response(pdf as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
