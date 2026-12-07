import "server-only";
import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";
import { z } from "zod";
import type { DetailedReport } from "./detailed";
import { buildFallbackExecutiveInsights, humanizeIndicatorLabel } from "./detailed-charts";
import type { ExecutivePdfInsights, ReportChartSpec } from "./pdf-charts";

const aiInsightsSchema = z.object({
  headline: z.string().trim().min(8).max(160),
  overview: z.string().trim().min(20).max(460),
  highlights: z.array(z.object({
    title: z.string().trim().min(3).max(60),
    detail: z.string().trim().min(10).max(200),
  })).min(2).max(4),
  recommendation: z.string().trim().min(10).max(240),
});

/**
 * Gera insights em linguagem simples para leitor leigo via IA (Groq),
 * com fallback automático e seguro para nunca bloquear ou quebrar a geração do PDF.
 */
export async function generateExecutivePdfInsights(
  report: DetailedReport,
  charts: readonly ReportChartSpec[],
): Promise<ExecutivePdfInsights> {
  const fallback = buildFallbackExecutiveInsights(report, charts);
  if (!process.env.GROQ_API_KEY?.trim() || report.rows.length === 0) return fallback;

  try {
    const payload = {
      titulo: report.title,
      filtros: report.filters,
      totalRegistros: report.rows.length,
      indicadores: report.indicators.map((i) => ({ label: humanizeIndicatorLabel(i.label), value: i.value })),
      graficos: charts.map((c) => ({
        titulo: c.title,
        dados: c.data.slice(0, 6).map((d) => ({ label: d.label, valor: d.displayValue ?? d.value })),
      })),
    };

    const result = await generateText({
      model: groq("openai/gpt-oss-20b"),
      temperature: 0.15,
      abortSignal: AbortSignal.timeout(8_000),
      providerOptions: { groq: { reasoningFormat: "hidden", reasoningEffort: "low" } },
      system: [
        "Você é um consultor sênior de gestão pública escrevendo o resumo executivo de um relatório oficial em PDF (português do Brasil).",
        "O leitor pode ser leigo em licitações e gestão: use linguagem clara, direta, elegante e fácil de entender, sem jargões técnicos.",
        "Baseie-se EXCLUSIVAMENTE nos números e gráficos fornecidos. Nunca invente fatos, nomes ou números fora do JSON.",
        "Responda SOMENTE com um JSON válido no formato:",
        '{"headline":"Frase curta de impacto resumindo o cenário","overview":"Parágrafo de 2 a 3 frases explicando de forma simples o que está acontecendo","highlights":[{"title":"Título curto","detail":"Explicação clara e prática com os dados fornecidos"}],"recommendation":"Uma recomendação prática e objetiva do próximo passo"}.',
      ].join(" "),
      prompt: JSON.stringify(payload),
    });

    const cleaned = result.text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = aiInsightsSchema.safeParse(JSON.parse(cleaned));
    if (!parsed.success) return fallback;
    return { ...parsed.data, generatedByAi: true };
  } catch {
    return fallback;
  }
}
