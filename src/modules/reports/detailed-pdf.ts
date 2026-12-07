import { PDFDocument, type PDFPage } from "pdf-lib";
import type { DetailedReport } from "./detailed";
import {
  buildChartsForDetailedReport,
  buildFallbackExecutiveInsights,
  humanizeIndicatorLabel,
  humanizeReportCell,
} from "./detailed-charts";
import {
  CONTENT_WIDTH,
  LETTERHEAD_CONTENT_BOTTOM,
  MARGIN,
  PAGE_HEIGHT,
  PAGE_WIDTH,
  PDF_COLORS,
  applyLetterheadFooters,
  createLetterheadStamper,
  drawExecutiveInsightsBox,
  drawLetterheadPageHeader,
  drawMetricCardsGrid,
  drawReportChart,
  embedPdfFonts,
  resolveReportBranding,
  safePdfText,
  wrapPdfText,
  type ExecutivePdfInsights,
  type LetterheadBranding,
  type PdfFonts,
  type ReportChartSpec,
} from "./pdf-charts";

export interface DetailedPdfOptions {
  branding?: LetterheadBranding;
  scopeLabel?: string;
  councilNames?: Readonly<Record<string, string>>;
  charts?: readonly ReportChartSpec[];
  insights?: ExecutivePdfInsights;
}

/** Calcula larguras proporcionais de coluna com base no cabeçalho e amostra de dados. */
function computeColumnWidths(columns: readonly string[], rows: readonly string[][]): number[] {
  const weights = columns.map((col, idx) => {
    const headerLen = col.length;
    const sample = rows.slice(0, 25).map((r) => (r[idx] ?? "").length);
    const avgLen = sample.length ? sample.reduce((a, b) => a + b, 0) / sample.length : headerLen;
    const isLongText = /objeto|licita|produto|registro|descri|origem|contrato/i.test(col);
    const base = Math.max(headerLen, Math.min(34, avgLen));
    return Math.max(6, isLongText ? base * 1.45 : base);
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  return weights.map((w) => (CONTENT_WIDTH * w) / totalWeight);
}

/** Desenha título de seção com detalhe institucional em laranja. */
function drawSectionHeading(page: PDFPage, title: string, subtitle: string | undefined, yTop: number, fonts: PdfFonts): number {
  page.drawText(safePdfText(title), {
    x: MARGIN,
    y: yTop - 11,
    size: 11,
    font: fonts.bold,
    color: PDF_COLORS.navy,
  });
  page.drawLine({
    start: { x: MARGIN, y: yTop - 16 },
    end: { x: MARGIN + 42, y: yTop - 16 },
    thickness: 1.2,
    color: PDF_COLORS.highlight,
  });
  if (subtitle) {
    page.drawText(safePdfText(subtitle), {
      x: MARGIN,
      y: yTop - 28,
      size: 7.5,
      font: fonts.regular,
      color: PDF_COLORS.muted,
    });
    return yTop - 38;
  }
  return yTop - 26;
}

/**
 * Gera PDF executivo em papel timbrado oficial com cartões de KPI,
 * caixa de insights de IA para leitor leigo, múltiplos gráficos vetoriais
 * e tabela detalhada profissional.
 */
export async function detailedReportPdf(
  data: DetailedReport,
  issuedBy: string,
  issuedAt: Date,
  options: DetailedPdfOptions = {},
): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const fonts = await embedPdfFonts(pdf);
  const stamp = await createLetterheadStamper(pdf);
  const branding = options.branding ?? resolveReportBranding();
  const scopeLabel = options.scopeLabel ?? (data.filters.join(" · ") || "Todos os órgãos autorizados");
  const charts = options.charts ?? buildChartsForDetailedReport(data, options.councilNames);
  const insights = options.insights ?? buildFallbackExecutiveInsights(data, charts);

  const meta = { title: data.title, issuedAt, issuedBy, scopeLabel };
  let pageCount = 0;

  const newPage = (): { page: PDFPage; y: number } => {
    const page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    stamp(page);
    pageCount += 1;
    const y = drawLetterheadPageHeader(page, branding, meta, fonts, pageCount === 1);
    return { page, y };
  };

  let { page, y } = newPage();

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < LETTERHEAD_CONTENT_BOTTOM) {
      ({ page, y } = newPage());
    }
  };

  // Título principal do relatório + filtros aplicados
  page.drawText(safePdfText(branding.institution), {
    x: MARGIN,
    y: y + 2,
    size: 8,
    font: fonts.bold,
    color: PDF_COLORS.navy,
  });
  y -= 14;
  const titleLines = wrapPdfText(data.title, fonts.bold, 15, CONTENT_WIDTH);
  titleLines.forEach((line) => {
    page.drawText(line, { x: MARGIN, y, size: 15, font: fonts.bold, color: PDF_COLORS.navy });
    y -= 18;
  });

  const filterSummary = data.filters.length
    ? `Recorte: ${data.filters.map((f) => humanizeReportCell(f, options.councilNames)).join("  |  ")}`
    : "Recorte: visão completa do escopo autorizado";
  const filterLines = wrapPdfText(filterSummary, fonts.regular, 8.2, CONTENT_WIDTH);
  filterLines.forEach((line) => {
    page.drawText(line, { x: MARGIN, y, size: 8.2, font: fonts.regular, color: PDF_COLORS.muted });
    y -= 11;
  });
  y -= 6;

  // Cartões de KPI consolidados
  const cards = data.indicators.slice(0, 8).map((item) => ({
    label: humanizeIndicatorLabel(item.label),
    value: item.value,
  }));
  y = drawMetricCardsGrid(page, cards, y, fonts);
  y -= 2;

  // Caixa destacada de Insights de IA / Leitura Executiva
  ensureSpace(175);
  y = drawExecutiveInsightsBox(page, insights, y, fonts);

  // Painel de gráficos (organizados inteligentemente: pares de 2 colunas + largura total para barras empilhadas)
  const validCharts = charts.filter((c) => c.data.length > 0);
  if (validCharts.length > 0) {
    ensureSpace(175);
    y = drawSectionHeading(
      page,
      "Painel Visual e Gráficos",
      "Leitura rápida dos números para entender o cenário em segundos",
      y,
      fonts,
    );

    const chartGap = 10;
    const halfWidth = (CONTENT_WIDTH - chartGap) / 2;
    let index = 0;

    while (index < validCharts.length) {
      const current = validCharts[index]!;
      if (current.kind === "stacked-bar") {
        const stackedHeight = 96;
        ensureSpace(stackedHeight + 12);
        drawReportChart(page, current, MARGIN, y, CONTENT_WIDTH, stackedHeight, fonts);
        y -= stackedHeight + 10;
        index += 1;
        continue;
      }

      const next = validCharts[index + 1];
      if (next && next.kind !== "stacked-bar") {
        const pairHeight = 156;
        ensureSpace(pairHeight + 12);
        drawReportChart(page, current, MARGIN, y, halfWidth, pairHeight, fonts);
        drawReportChart(page, next, MARGIN + halfWidth + chartGap, y, halfWidth, pairHeight, fonts);
        y -= pairHeight + 10;
        index += 2;
      } else {
        const fullHeight = 152;
        ensureSpace(fullHeight + 12);
        drawReportChart(page, current, MARGIN, y, CONTENT_WIDTH, fullHeight, fonts);
        y -= fullHeight + 10;
        index += 1;
      }
    }
  }

  // Tabela detalhada profissional (com cabeçalho repetido e células com quebra de linha)
  ensureSpace(90);
  y -= 4;
  y = drawSectionHeading(
    page,
    "Detalhamento Completo",
    data.summary,
    y,
    fonts,
  );

  const displayRows = data.rows.map((row) => row.map((cell) => humanizeReportCell(cell, options.councilNames)));
  const colWidths = computeColumnWidths(data.columns, displayRows);
  const fontSize = data.columns.length >= 9 ? 6.4 : data.columns.length >= 7 ? 7.0 : 7.6;
  const lineHeight = fontSize + 2.4;

  const drawTableHeader = () => {
    const headerLines = data.columns.map((col, idx) =>
      wrapPdfText(col, fonts.bold, fontSize, Math.max(20, colWidths[idx]! - 6)).slice(0, 2),
    );
    const maxLines = Math.max(1, ...headerLines.map((l) => l.length));
    const headerH = maxLines * lineHeight + 9;
    ensureSpace(headerH + 18);
    page.drawRectangle({ x: MARGIN, y: y - headerH, width: CONTENT_WIDTH, height: headerH, color: PDF_COLORS.navy });
    let cx = MARGIN;
    headerLines.forEach((lines, idx) => {
      lines.forEach((line, lineIdx) => {
        page.drawText(line, {
          x: cx + 3.5,
          y: y - 5 - fontSize - lineIdx * lineHeight,
          size: fontSize,
          font: fonts.bold,
          color: PDF_COLORS.white,
        });
      });
      cx += colWidths[idx]!;
    });
    y -= headerH;
  };

  if (displayRows.length === 0) {
    page.drawRectangle({
      x: MARGIN,
      y: y - 28,
      width: CONTENT_WIDTH,
      height: 28,
      color: PDF_COLORS.surface,
      borderColor: PDF_COLORS.border,
      borderWidth: 0.6,
    });
    page.drawText("Nenhum registro encontrado para os filtros selecionados.", {
      x: MARGIN + 10,
      y: y - 17,
      size: 8.5,
      font: fonts.regular,
      color: PDF_COLORS.muted,
    });
    y -= 38;
  } else {
    drawTableHeader();
    displayRows.forEach((row, rowIndex) => {
      const cellLines = data.columns.map((_, idx) =>
        wrapPdfText(row[idx] ?? "-", fonts.regular, fontSize, Math.max(20, colWidths[idx]! - 6)).slice(0, 4),
      );
      const maxLines = Math.max(1, ...cellLines.map((l) => l.length));
      const rowH = maxLines * lineHeight + 7;

      if (y - rowH < LETTERHEAD_CONTENT_BOTTOM) {
        ({ page, y } = newPage());
        drawTableHeader();
      }

      const bg = rowIndex % 2 === 1 ? PDF_COLORS.surface : PDF_COLORS.white;
      page.drawRectangle({
        x: MARGIN,
        y: y - rowH,
        width: CONTENT_WIDTH,
        height: rowH,
        color: bg,
        borderColor: PDF_COLORS.border,
        borderWidth: 0.35,
      });

      let cx = MARGIN;
      cellLines.forEach((lines, idx) => {
        lines.forEach((line, lineIdx) => {
          page.drawText(line, {
            x: cx + 3.5,
            y: y - 4 - fontSize - lineIdx * lineHeight,
            size: fontSize,
            font: idx === 0 ? fonts.bold : fonts.regular,
            color: PDF_COLORS.ink,
          });
        });
        cx += colWidths[idx]!;
      });
      y -= rowH;
    });
    y -= 10;
  }

  // Observações e transparência metodológica
  if (data.limitations.length > 0) {
    const noteLines = data.limitations.flatMap((item) => wrapPdfText(`- ${item}`, fonts.regular, 7.4, CONTENT_WIDTH - 20));
    const notesH = 22 + noteLines.length * 10 + 8;
    ensureSpace(notesH);
    page.drawRectangle({
      x: MARGIN,
      y: y - notesH,
      width: CONTENT_WIDTH,
      height: notesH,
      color: PDF_COLORS.surface,
      borderColor: PDF_COLORS.border,
      borderWidth: 0.6,
    });
    page.drawText("Notas metodológicas e transparência", {
      x: MARGIN + 10,
      y: y - 14,
      size: 8.2,
      font: fonts.bold,
      color: PDF_COLORS.navy,
    });
    let ny = y - 26;
    noteLines.forEach((line) => {
      page.drawText(line, { x: MARGIN + 10, y: ny, size: 7.4, font: fonts.regular, color: PDF_COLORS.muted });
      ny -= 10;
    });
  }

  applyLetterheadFooters(pdf, branding, issuedAt, fonts);
  return pdf.save();
}
