import type { DetailedReport } from "./detailed";
import { CHART_PALETTE, PDF_COLORS, type ChartDatum, type ExecutivePdfInsights, type ReportChartSpec } from "./pdf-charts";

const HUMAN_LABELS: Record<string, string> = {
  em_andamento: "Em andamento",
  aguardando_providencia: "Aguardando providência",
  concluido: "Concluído",
  cancelado: "Cancelado",
  registro_precos: "Registro de preços",
  contrato: "Somente contrato",
  vigente: "Vigente",
  vencido: "Vencido",
  vencida: "Vencida",
  encerrado: "Encerrado",
  entry: "Entrada",
  consumption: "Consumo",
  adjustment_in: "Ajuste (+)",
  adjustment_out: "Ajuste (-)",
  transfer_in: "Transferência (+)",
  transfer_out: "Transferência (-)",
  success: "Concluído",
  denied: "Negado",
  error: "Erro",
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Traduz códigos internos e UUIDs de órgão para rótulos legíveis no PDF. */
export function humanizeReportCell(
  value: string,
  councilNames?: Readonly<Record<string, string>>,
): string {
  const trimmed = value.trim();
  if (!trimmed) return "-";
  if (councilNames && councilNames[trimmed]) return councilNames[trimmed]!;
  if (HUMAN_LABELS[trimmed]) return HUMAN_LABELS[trimmed]!;
  if (UUID_REGEX.test(trimmed)) return `Ref. ${trimmed.slice(0, 8)}`;
  return trimmed;
}

export function humanizeIndicatorLabel(label: string): string {
  return HUMAN_LABELS[label.trim()] ?? label;
}

function parseBrNumber(raw: string): number {
  const cleaned = raw
    .replace(/R\$/gi, "")
    .replace(/\s+/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMoneyShort(value: number): string {
  if (value >= 1_000_000) return `R$ ${(value / 1_000_000).toFixed(1).replace(".", ",")}M`;
  if (value >= 1_000) return `R$ ${(value / 1_000).toFixed(1).replace(".", ",")}k`;
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
}

function countByColumn(
  rows: readonly string[][],
  colIndex: number,
  councilNames?: Readonly<Record<string, string>>,
  limit = 6,
): ChartDatum[] {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const label = humanizeReportCell(row[colIndex] ?? "Não informado", councilNames);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, value], index) => ({
      label,
      value,
      displayValue: String(value),
      color: CHART_PALETTE[index % CHART_PALETTE.length]!,
    }));
}

function sumByColumn(
  rows: readonly string[][],
  groupCol: number,
  valueCol: number,
  councilNames?: Readonly<Record<string, string>>,
  currency = false,
  limit = 6,
): ChartDatum[] {
  const totals = new Map<string, number>();
  for (const row of rows) {
    const label = humanizeReportCell(row[groupCol] ?? "Não informado", councilNames);
    const val = parseBrNumber(row[valueCol] ?? "0");
    if (val <= 0) continue;
    totals.set(label, (totals.get(label) ?? 0) + val);
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, value], index) => ({
      label,
      value,
      displayValue: currency ? formatMoneyShort(value) : new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value),
      color: CHART_PALETTE[index % CHART_PALETTE.length]!,
    }));
}

/**
 * Gera de 3 a 4 gráficos variados (rosca, barras horizontais, colunas verticais e barra proporcional)
 * para qualquer relatório detalhado, facilitando a leitura por gestores leigos.
 */
export function buildChartsForDetailedReport(
  report: DetailedReport,
  councilNames?: Readonly<Record<string, string>>,
): ReportChartSpec[] {
  const title = report.title.toLowerCase();
  const rows = report.rows;

  if (title.includes("licitações previstas")) {
    const byPriority = countByColumn(rows, 3, councilNames);
    const byCouncil = countByColumn(rows, 1, councilNames);
    const byOrigin = countByColumn(rows, 5, councilNames);
    const closedDate = rows.filter((r) => !(r[2] ?? "").includes("provisório") && (r[2] ?? "") !== "Sem dia fechado").length;
    const provisional = rows.length - closedDate;
    const withProcess = rows.filter((r) => (r[6] ?? "") !== "Ainda sem processo").length;
    const withoutProcess = rows.length - withProcess;

    return [
      {
        id: "priority",
        kind: "donut",
        title: "Licitações por prioridade",
        subtitle: "Mostra o que exige atenção imediata primeiro",
        data: byPriority,
      },
      {
        id: "council",
        kind: "horizontal-bar",
        title: "Volume por órgão",
        subtitle: "Quantas licitações pertencem a cada órgão no mês",
        data: byCouncil,
      },
      {
        id: "readiness",
        kind: "stacked-bar",
        title: "Andamento: já tem processo aberto?",
        subtitle: "Compara demandas com processo iniciado vs. ainda pendentes",
        data: [
          { label: "Com processo aberto", value: withProcess, color: PDF_COLORS.emerald },
          { label: "Ainda sem processo", value: withoutProcess, color: PDF_COLORS.highlight },
        ],
      },
      {
        id: "dates-origin",
        kind: "vertical-bar",
        title: "Origem e definição de datas",
        subtitle: "Como as demandas entraram e quantas têm data fechada",
        data: [
          ...byOrigin.slice(0, 3),
          { label: "Data fechada", value: closedDate, color: PDF_COLORS.blue },
          { label: "Data provisória", value: provisional, color: PDF_COLORS.amber },
        ],
      },
    ];
  }

  if (title.includes("processos")) {
    const byStatus = countByColumn(rows, 3, councilNames);
    const byCouncil = countByColumn(rows, 2, councilNames);
    const byMode = countByColumn(rows, 4, councilNames);
    const approvedIndicator = report.indicators.find((i) => i.label.toLowerCase().includes("aprovada"));
    const approved = approvedIndicator ? parseBrNumber(approvedIndicator.value) : 0;
    const notApproved = Math.max(0, rows.length - approved);

    return [
      {
        id: "status",
        kind: "donut",
        title: "Processos por situação",
        subtitle: "Panorama geral do estágio atual dos processos",
        data: byStatus,
      },
      {
        id: "council",
        kind: "horizontal-bar",
        title: "Processos por órgão",
        subtitle: "Distribuição da carga de processos entre os órgãos",
        data: byCouncil,
      },
      {
        id: "approved",
        kind: "stacked-bar",
        title: "Processos com solicitação aprovada",
        subtitle: "Proporção de processos que já passaram pela aprovação",
        data: [
          { label: "Com solicitação aprovada", value: approved, color: PDF_COLORS.emerald },
          { label: "Sem aprovação registrada", value: notApproved, color: PDF_COLORS.amber },
        ],
      },
      {
        id: "mode",
        kind: "vertical-bar",
        title: "Por modalidade de contratação",
        subtitle: "Como as compras estão sendo contratadas",
        data: byMode,
      },
    ];
  }

  if (title.includes("contratos")) {
    const byStatus = countByColumn(rows, 5, councilNames);
    const valueByCouncil = sumByColumn(rows, 1, 6, councilNames, true);
    const received = rows.reduce((sum, r) => sum + parseBrNumber(r[8] ?? "0"), 0);
    const pending = rows.reduce((sum, r) => sum + parseBrNumber(r[9] ?? "0"), 0);
    const topContracts = rows
      .map((r) => ({ label: `Contr. ${r[0] ?? "-"}`, value: parseBrNumber(r[6] ?? "0") }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 5)
      .map((item, idx) => ({
        ...item,
        displayValue: formatMoneyShort(item.value),
        color: CHART_PALETTE[idx % CHART_PALETTE.length]!,
      }));

    return [
      {
        id: "contract-status",
        kind: "donut",
        title: "Situação dos contratos",
        subtitle: "Proporção entre contratos ativos, vencidos e encerrados",
        data: byStatus,
      },
      {
        id: "contract-value-council",
        kind: "horizontal-bar",
        title: "Valor contratado por órgão",
        subtitle: "Onde está concentrado o volume financeiro contratado",
        data: valueByCouncil,
      },
      {
        id: "contract-delivery",
        kind: "stacked-bar",
        title: "Execução física (recebido vs. pendente)",
        subtitle: "Acompanhamento das quantidades já entregues pelos fornecedores",
        data: [
          { label: "Já recebido", value: received, color: PDF_COLORS.emerald },
          { label: "Saldo pendente", value: pending, color: PDF_COLORS.highlight },
        ],
      },
      {
        id: "contract-top",
        kind: "vertical-bar",
        title: "Maiores contratos por valor",
        subtitle: "Contratos com maior impacto financeiro no período",
        data: topContracts,
      },
    ];
  }

  if (title.includes("atas")) {
    const byValidity = countByColumn(rows, 2, councilNames);
    const valueByCouncil = sumByColumn(rows, 1, 8, councilNames, true);
    const contracted = rows.reduce((sum, r) => sum + parseBrNumber(r[6] ?? "0"), 0);
    const balance = rows.reduce((sum, r) => sum + parseBrNumber(r[7] ?? "0"), 0);
    const topAtas = rows
      .map((r) => ({ label: `Ata ${r[0] ?? "-"}`, value: parseBrNumber(r[8] ?? "0") }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 5)
      .map((item, idx) => ({
        ...item,
        displayValue: formatMoneyShort(item.value),
        color: CHART_PALETTE[idx % CHART_PALETTE.length]!,
      }));

    return [
      {
        id: "ata-validity",
        kind: "donut",
        title: "Vigência das atas",
        subtitle: "Quantas atas estão ativas para uso vs. vencidas",
        data: byValidity,
      },
      {
        id: "ata-council",
        kind: "horizontal-bar",
        title: "Valor registrado por órgão",
        subtitle: "Total registrado em atas por órgão",
        data: valueByCouncil,
      },
      {
        id: "ata-consumption",
        kind: "stacked-bar",
        title: "Consumo do saldo das atas",
        subtitle: "Quanto já foi contratado e quanto ainda está disponível",
        data: [
          { label: "Já contratado", value: contracted, color: PDF_COLORS.blue },
          { label: "Saldo disponível", value: balance, color: PDF_COLORS.emerald },
        ],
      },
      {
        id: "ata-top",
        kind: "vertical-bar",
        title: "Maiores atas por valor registrado",
        subtitle: "Atas de maior porte no escopo consultado",
        data: topAtas,
      },
    ];
  }

  if (title.includes("estoque")) {
    const byType = countByColumn(rows, 3, councilNames);
    const topProducts = sumByColumn(rows, 2, 4, councilNames, false, 6);
    const entries = parseBrNumber(report.indicators[0]?.value ?? "0");
    const exits = parseBrNumber(report.indicators[1]?.value ?? "0");

    return [
      {
        id: "stock-type",
        kind: "donut",
        title: "Movimentações por tipo",
        subtitle: "Distribuição entre entradas, consumos, ajustes e transferências",
        data: byType,
      },
      {
        id: "stock-products",
        kind: "horizontal-bar",
        title: "Produtos mais movimentados",
        subtitle: "Itens com maior giro em quantidade no período",
        data: topProducts,
      },
      {
        id: "stock-balance",
        kind: "stacked-bar",
        title: "Balanço de entradas vs. saídas",
        subtitle: "Relação entre reposição de estoque e consumo",
        data: [
          { label: "Entradas", value: entries, color: PDF_COLORS.emerald },
          { label: "Saídas", value: exits, color: PDF_COLORS.highlight },
        ],
      },
      {
        id: "stock-council",
        kind: "vertical-bar",
        title: "Movimentações por órgão",
        subtitle: "Volume de registros de estoque por unidade",
        data: countByColumn(rows, 1, councilNames),
      },
    ];
  }

  if (title.includes("estagiários")) {
    const activities = rows.map((r, idx) => ({
      label: r[0] ?? "-",
      value: parseBrNumber(r[1] ?? "0"),
      color: CHART_PALETTE[idx % CHART_PALETTE.length]!,
    })).sort((a, b) => b.value - a.value).slice(0, 6);
    const completed = rows.map((r, idx) => ({
      label: r[0] ?? "-",
      value: parseBrNumber(r[4] ?? "0"),
      color: CHART_PALETTE[idx % CHART_PALETTE.length]!,
    })).sort((a, b) => b.value - a.value).slice(0, 6);
    const onTime = rows.reduce((sum, r) => sum + parseBrNumber(r[8] ?? "0"), 0);
    const late = rows.reduce((sum, r) => sum + parseBrNumber(r[6] ?? "0"), 0);

    return [
      {
        id: "intern-activities",
        kind: "horizontal-bar",
        title: "Atividades registradas por estagiário",
        subtitle: "Volume total de ações auditadas no mês",
        data: activities,
      },
      {
        id: "intern-tasks",
        kind: "vertical-bar",
        title: "Tarefas concluídas por estagiário",
        subtitle: "Entregas finalizadas no período selecionado",
        data: completed,
      },
      {
        id: "intern-punctuality",
        kind: "stacked-bar",
        title: "Cumprimento de prazos da equipe",
        subtitle: "Entregas no prazo comparadas às conclusões em atraso",
        data: [
          { label: "No prazo", value: onTime, color: PDF_COLORS.emerald },
          { label: "Em atraso", value: late, color: PDF_COLORS.red },
        ],
      },
    ];
  }

  const bySource = countByColumn(rows, 1, councilNames);
  const numericIndicators = report.indicators
    .map((item, idx) => ({
      label: humanizeIndicatorLabel(item.label),
      value: parseBrNumber(item.value),
      displayValue: item.value,
      color: CHART_PALETTE[idx % CHART_PALETTE.length]!,
    }))
    .filter((item) => item.value > 0);
  const onTimeInd = report.indicators.find((i) => i.label.toLowerCase().includes("prazos cumpridos"));
  const lateInd = report.indicators.find((i) => i.label.toLowerCase().includes("atraso"));

  return [
    {
      id: "collab-source",
      kind: "donut",
      title: "Distribuição das atividades por origem",
      subtitle: "Onde a atuação esteve mais concentrada no período",
      data: bySource,
    },
    {
      id: "collab-indicators",
      kind: "horizontal-bar",
      title: "Principais entregas e indicadores",
      subtitle: "Resumo visual dos números consolidados",
      data: numericIndicators.slice(0, 6),
    },
    {
      id: "collab-deadlines",
      kind: "stacked-bar",
      title: "Pontualidade nas entregas",
      subtitle: "Comparação entre prazos cumpridos e entregas em atraso",
      data: [
        { label: "Prazos cumpridos", value: parseBrNumber(onTimeInd?.value ?? "0"), color: PDF_COLORS.emerald },
        { label: "Conclusões em atraso", value: parseBrNumber(lateInd?.value ?? "0"), color: PDF_COLORS.red },
      ],
    },
  ];
}

/** Gera leitura executiva clara para leigo sem depender de API externa (fallback determinístico). */
export function buildFallbackExecutiveInsights(
  report: DetailedReport,
  charts: readonly ReportChartSpec[],
): ExecutivePdfInsights {
  const total = report.rows.length;
  const topIndicators = report.indicators.slice(0, 4).map((i) => `${humanizeIndicatorLabel(i.label)}: ${i.value}`);

  if (total === 0) {
    return {
      generatedByAi: false,
      headline: `Nenhum registro encontrado em ${report.title.toLowerCase()}`,
      overview:
        "Para o período e o órgão selecionados, o sistema não encontrou movimentações ou registros cadastrados. Isso indica ausência de pendências nesse recorte ou necessidade de ampliar o mês ou o órgão consultado.",
      highlights: [
        { title: "Recorte sem movimentação", detail: "Não há itens ativos para listar nos filtros escolhidos." },
        { title: "Sugestão de consulta", detail: "Tente selecionar 'Todos os órgãos' ou outro mês de referência." },
      ],
      recommendation: "Confirme se as demandas desse período já foram cadastradas no sistema ou gere o PDF com um filtro mais amplo.",
    };
  }

  const highlights: { title: string; detail: string }[] = [
    {
      title: "Resumo em números",
      detail: `Foram encontrados ${total} registro(s). Principais indicadores: ${topIndicators.join(" | ") || "ver painel acima"}.`,
    },
  ];

  for (const chart of charts.slice(0, 3)) {
    const sorted = [...chart.data].filter((d) => d.value > 0).sort((a, b) => b.value - a.value);
    const leader = sorted[0];
    const sum = sorted.reduce((acc, item) => acc + item.value, 0);
    if (leader && sum > 0) {
      const pct = Math.round((leader.value / sum) * 100);
      highlights.push({
        title: chart.title,
        detail: `O maior destaque é "${leader.label}", concentrando ${leader.displayValue ?? leader.value} (${pct}% do total deste gráfico).`,
      });
    }
  }

  const titleLower = report.title.toLowerCase();
  const recommendation = titleLower.includes("licitações")
    ? "Priorize as licitações de prioridade Alta e abra o processo administrativo daquelas que ainda estão sem processo."
    : titleLower.includes("contratos")
      ? "Acompanhe primeiro os contratos próximos do vencimento (30 dias) e verifique os saldos pendentes de entrega."
      : titleLower.includes("atas")
        ? "Atenção às atas vencidas ou com saldo alto disponível para aproveitar o registro de preços antes do encerramento."
        : titleLower.includes("estoque")
          ? "Revise os produtos de maior giro e confirme a reposição dos itens com saldo físico baixo."
          : "Use os gráficos acima para identificar gargalos rapidamente e acompanhe os itens detalhados nas páginas seguintes.";

  return {
    generatedByAi: false,
    headline: `Panorama executivo: ${total} registro(s) analisados`,
    overview: `Este relatório consolida os dados oficiais de "${report.title}" em gráficos fáceis de interpretar. Os indicadores abaixo destacam onde está o maior volume e o que merece atenção imediata da gestão.`,
    highlights: highlights.slice(0, 4),
    recommendation,
  };
}
