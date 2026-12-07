import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { StandardFonts, rgb, type PDFDocument, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";

export const PAGE_WIDTH = 595.28;
export const PAGE_HEIGHT = 841.89;
export const MARGIN = 48;
/** Abaixo da curva do timbrado oficial. */
export const LETTERHEAD_CONTENT_TOP = PAGE_HEIGHT - 132;
/** Acima da faixa de contato do timbrado oficial. */
export const LETTERHEAD_CONTENT_BOTTOM = 72;
export const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

export type PdfColor = ReturnType<typeof rgb>;

/** Paleta institucional alinhada à marca Warley Sales (navy + destaque laranja). */
export const PDF_COLORS = {
  navy: rgb(0.059, 0.161, 0.259),
  navyLight: rgb(0.11, 0.24, 0.36),
  navySoft: rgb(0.92, 0.95, 0.98),
  highlight: rgb(0.886, 0.459, 0.125),
  highlightSoft: rgb(0.996, 0.953, 0.902),
  emerald: rgb(0.055, 0.624, 0.431),
  blue: rgb(0.145, 0.388, 0.922),
  amber: rgb(0.851, 0.467, 0.024),
  red: rgb(0.82, 0.22, 0.22),
  purple: rgb(0.486, 0.227, 0.929),
  teal: rgb(0.051, 0.58, 0.533),
  ink: rgb(0.11, 0.15, 0.20),
  muted: rgb(0.40, 0.45, 0.52),
  border: rgb(0.84, 0.87, 0.91),
  surface: rgb(0.965, 0.975, 0.985),
  watermark: rgb(0.945, 0.958, 0.972),
  white: rgb(1, 1, 1),
};

/** Poucas cores, próximas do navy e do laranja do timbrado. */
export const CHART_PALETTE: PdfColor[] = [
  PDF_COLORS.navy,
  rgb(0.55, 0.62, 0.68),
  PDF_COLORS.highlight,
  rgb(0.29, 0.42, 0.52),
  rgb(0.73, 0.58, 0.40),
  rgb(0.78, 0.82, 0.86),
];

export interface PdfFonts {
  regular: PDFFont;
  bold: PDFFont;
}

export interface LetterheadBranding {
  institution: string;
  subtitle: string;
  documentCode?: string;
}

export interface LetterheadMeta {
  title: string;
  issuedAt: Date;
  issuedBy: string;
  scopeLabel: string;
}

export interface ChartDatum {
  label: string;
  value: number;
  displayValue?: string;
  color?: PdfColor;
}

export type ReportChartKind = "donut" | "horizontal-bar" | "vertical-bar" | "stacked-bar";

export interface ReportChartSpec {
  id: string;
  kind: ReportChartKind;
  title: string;
  subtitle: string;
  data: ChartDatum[];
}

export interface ExecutivePdfInsights {
  generatedByAi: boolean;
  headline: string;
  overview: string;
  highlights: { title: string; detail: string }[];
  recommendation: string;
}

export function resolveReportBranding(): LetterheadBranding {
  return {
    institution: process.env.REPORT_INSTITUTION_NAME?.trim() || "Warley Sales",
    subtitle: process.env.REPORT_INSTITUTION_SUBTITLE?.trim() || "Licitações & Gestão Operacional",
  };
}

/** Sanitiza caracteres fora de WinAnsi para evitar falha de fonte no pdf-lib. */
export function safePdfText(value: unknown): string {
  return String(value ?? "-")
    .replace(/[–—]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, "-")
    .replace(/\s+/g, " ")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "")
    .trim() || "-";
}

export function formatFortalezaDateTime(value: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Fortaleza",
    dateStyle: "short",
    timeStyle: "short",
  }).format(value);
}

export function wrapPdfText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = safePdfText(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (font.widthOfTextAtSize(word, size) > maxWidth) {
      if (line) {
        lines.push(line);
        line = "";
      }
      let part = "";
      for (const ch of word) {
        if (font.widthOfTextAtSize(part + ch, size) > maxWidth && part) {
          lines.push(part);
          part = ch;
        } else {
          part += ch;
        }
      }
      line = part;
      continue;
    }
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : ["-"];
}

export async function embedPdfFonts(document: PDFDocument): Promise<PdfFonts> {
  const [regular, bold] = await Promise.all([
    document.embedFont(StandardFonts.Helvetica),
    document.embedFont(StandardFonts.HelveticaBold),
  ]);
  return { regular, bold };
}

function letterheadPath(): string {
  const candidates = [
    join(process.cwd(), "src/modules/reports/assets/papel-timbrado.png"),
    join(process.cwd(), "modules/reports/assets/papel-timbrado.png"),
  ];
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error("Papel timbrado oficial não encontrado.");
  return found;
}

/** Estampa o PNG oficial em cada página. O logotipo, a marca d'água e o rodapé já estão na arte. */
export async function createLetterheadStamper(document: PDFDocument): Promise<(page: PDFPage) => void> {
  const image: PDFImage = await document.embedPng(readFileSync(letterheadPath()));
  return (page) => {
    page.drawImage(image, { x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT });
  };
}

/** Reserva a área útil do timbrado. Na continuação, só o título corrido. */
export function drawLetterheadPageHeader(
  page: PDFPage,
  _branding: LetterheadBranding,
  meta: LetterheadMeta,
  fonts: PdfFonts,
  isFirstPage: boolean,
): number {
  if (!isFirstPage) {
    page.drawText(safePdfText(meta.title).slice(0, 78), {
      x: MARGIN,
      y: LETTERHEAD_CONTENT_TOP + 4,
      size: 8,
      font: fonts.regular,
      color: PDF_COLORS.muted,
    });
    return LETTERHEAD_CONTENT_TOP - 14;
  }
  return LETTERHEAD_CONTENT_TOP;
}

/** Numeração discreta acima da faixa de contato, sem desenhar outro rodapé. */
export function applyLetterheadFooters(
  document: PDFDocument,
  branding: LetterheadBranding,
  _issuedAt: Date,
  fonts: PdfFonts,
): void {
  const pages = document.getPages();
  const total = pages.length;
  pages.forEach((page, index) => {
    const caption = safePdfText(branding.institution);
    page.drawText(caption, {
      x: MARGIN,
      y: LETTERHEAD_CONTENT_BOTTOM - 12,
      size: 7,
      font: fonts.regular,
      color: PDF_COLORS.muted,
    });
    const pageText = `Página ${index + 1} de ${total}`;
    const pageW = fonts.regular.widthOfTextAtSize(pageText, 7);
    page.drawText(pageText, {
      x: PAGE_WIDTH - MARGIN - pageW,
      y: LETTERHEAD_CONTENT_BOTTOM - 12,
      size: 7,
      font: fonts.regular,
      color: PDF_COLORS.muted,
    });
  });
}

/** Cartões de KPI em grid automático (até 4 por linha). */
export function drawMetricCardsGrid(
  page: PDFPage,
  metrics: { label: string; value: string; accent?: PdfColor }[],
  yTop: number,
  fonts: PdfFonts,
): number {
  if (metrics.length === 0) return yTop;
  const cols = Math.min(4, Math.max(2, metrics.length <= 3 ? metrics.length : 4));
  const gap = 14;
  const cardWidth = (CONTENT_WIDTH - gap * (cols - 1)) / cols;
  const cardHeight = 46;
  let y = yTop;

  for (let start = 0; start < metrics.length; start += cols) {
    const slice = metrics.slice(start, start + cols);
    slice.forEach((metric, index) => {
      const x = MARGIN + index * (cardWidth + gap);
      page.drawLine({
        start: { x, y: y - cardHeight },
        end: { x: x + cardWidth, y: y - cardHeight },
        thickness: 0.4,
        color: PDF_COLORS.border,
      });

      const valueText = safePdfText(metric.value);
      const valueSize = valueText.length > 13 ? 11 : valueText.length > 9 ? 13 : 16;
      page.drawText(valueText, {
        x,
        y: y - 20,
        size: valueSize,
        font: fonts.bold,
        color: PDF_COLORS.navy,
      });

      const labelLines = wrapPdfText(metric.label, fonts.regular, 7.2, cardWidth - 4).slice(0, 2);
      labelLines.forEach((line, lineIdx) => {
        page.drawText(line, {
          x,
          y: y - 34 - lineIdx * 9,
          size: 7.2,
          font: fonts.regular,
          color: PDF_COLORS.muted,
        });
      });
    });
    y -= cardHeight + 12;
  }
  return y - 4;
}

/** Caixa destacada de Insights de IA / Leitura Executiva em linguagem simples. */
export function drawExecutiveInsightsBox(
  page: PDFPage,
  insights: ExecutivePdfInsights,
  yTop: number,
  fonts: PdfFonts,
): number {
  const innerWidth = CONTENT_WIDTH - 28;
  const headlineLines = wrapPdfText(insights.headline, fonts.bold, 10, innerWidth);
  const overviewLines = wrapPdfText(insights.overview, fonts.regular, 8.3, innerWidth);
  const highlightBlocks = insights.highlights.slice(0, 4).map((item, idx) => ({
    index: idx + 1,
    lines: wrapPdfText(`${item.title}: ${item.detail}`, fonts.regular, 8, innerWidth - 16),
  }));
  const recLines = wrapPdfText(`Próximo passo sugerido: ${insights.recommendation}`, fonts.bold, 8, innerWidth - 12);

  const highlightHeight = highlightBlocks.reduce((sum, block) => sum + block.lines.length * 10.5 + 4, 0);
  const boxHeight =
    26 +
    headlineLines.length * 13 +
    4 +
    overviewLines.length * 11 +
    8 +
    highlightHeight +
    10 +
    recLines.length * 10.5 +
    14;

  page.drawRectangle({
    x: MARGIN,
    y: yTop - boxHeight,
    width: CONTENT_WIDTH,
    height: boxHeight,
    color: rgb(0.98, 0.985, 0.99),
    borderColor: PDF_COLORS.border,
    borderWidth: 0.4,
  });

  const badgeLabel = insights.generatedByAi ? "INSIGHTS DE IA - LEITURA FÁCIL" : "LEITURA EXECUTIVA DOS DADOS";
  page.drawText(badgeLabel, {
    x: MARGIN + 14,
    y: yTop - 16,
    size: 7,
    font: fonts.bold,
    color: PDF_COLORS.highlight,
  });

  let cursorY = yTop - 36;
  headlineLines.forEach((line) => {
    page.drawText(line, { x: MARGIN + 14, y: cursorY, size: 10, font: fonts.bold, color: PDF_COLORS.navy });
    cursorY -= 13;
  });
  cursorY -= 2;

  overviewLines.forEach((line) => {
    page.drawText(line, { x: MARGIN + 14, y: cursorY, size: 8.3, font: fonts.regular, color: PDF_COLORS.ink });
    cursorY -= 11;
  });
  cursorY -= 5;

  highlightBlocks.forEach((block) => {
    page.drawCircle({ x: MARGIN + 19, y: cursorY + 2.5, size: 4.8, color: PDF_COLORS.highlight });
    page.drawText(String(block.index), {
      x: MARGIN + 17.2,
      y: cursorY + 0.2,
      size: 6.5,
      font: fonts.bold,
      color: PDF_COLORS.white,
    });
    block.lines.forEach((line) => {
      page.drawText(line, { x: MARGIN + 29, y: cursorY, size: 8, font: fonts.regular, color: PDF_COLORS.ink });
      cursorY -= 10.5;
    });
    cursorY -= 3.5;
  });

  // Caixa interna de recomendação prática
  const recBoxH = recLines.length * 10.5 + 10;
  page.drawRectangle({
    x: MARGIN + 14,
    y: cursorY - recBoxH + 6,
    width: CONTENT_WIDTH - 26,
    height: recBoxH,
    color: PDF_COLORS.white,
    borderColor: PDF_COLORS.border,
    borderWidth: 0.4,
  });
  let recY = cursorY - 4;
  recLines.forEach((line) => {
    page.drawText(line, { x: MARGIN + 20, y: recY, size: 8, font: fonts.bold, color: PDF_COLORS.navy });
    recY -= 10.5;
  });

  return yTop - boxHeight - 12;
}

/** Calcula o caminho SVG de uma fatia de rosca (em coordenadas relativas a (0,0) com y crescendo para baixo). */
function donutSlicePath(outerR: number, innerR: number, startAngle: number, endAngle: number): string {
  const span = Math.max(0.001, endAngle - startAngle);
  const steps = Math.max(12, Math.ceil((span / (Math.PI * 2)) * 48));
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const angle = startAngle + (span * i) / steps;
    const px = Math.cos(angle) * outerR;
    const py = Math.sin(angle) * outerR;
    points.push(`${i === 0 ? "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)}`);
  }
  for (let i = steps; i >= 0; i--) {
    const angle = startAngle + (span * i) / steps;
    const px = Math.cos(angle) * innerR;
    const py = Math.sin(angle) * innerR;
    points.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
  }
  points.push("Z");
  return points.join(" ");
}

function drawChartCardFrame(
  page: PDFPage,
  title: string,
  subtitle: string,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  page.drawText(safePdfText(title).slice(0, 48), {
    x: x,
    y: yTop - 12,
    size: 9,
    font: fonts.bold,
    color: PDF_COLORS.navy,
  });
  page.drawText(safePdfText(subtitle).slice(0, 72), {
    x,
    y: yTop - 24,
    size: 7,
    font: fonts.regular,
    color: PDF_COLORS.muted,
  });
  page.drawLine({
    start: { x, y: yTop - 30 },
    end: { x: x + width, y: yTop - 30 },
    thickness: 0.4,
    color: PDF_COLORS.border,
  });
}

/** Gráfico de rosca (Donut) vetorial com legenda lateral e porcentagens. */
export function drawDonutChart(
  page: PDFPage,
  spec: ReportChartSpec,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  drawChartCardFrame(page, spec.title, spec.subtitle, x, yTop, width, height, fonts);
  const active = spec.data.filter((item) => item.value > 0);
  const total = active.reduce((sum, item) => sum + item.value, 0);

  const outerR = Math.min(44, (height - 54) / 2);
  const innerR = outerR * 0.56;
  const cx = x + 14 + outerR;
  const cy = yTop - 42 - (height - 52) / 2;

  if (total <= 0) {
    page.drawCircle({ x: cx, y: cy, size: outerR, color: PDF_COLORS.surface, borderColor: PDF_COLORS.border, borderWidth: 0.8 });
    page.drawCircle({ x: cx, y: cy, size: innerR, color: PDF_COLORS.white });
    page.drawText("Sem dados", { x: x + 14 + outerR * 2 + 14, y: cy, size: 8, font: fonts.regular, color: PDF_COLORS.muted });
    return;
  }

  let angle = -Math.PI / 2;
  active.forEach((item, index) => {
    const ratio = item.value / total;
    const sweep = ratio >= 0.999 ? Math.PI * 1.999 : ratio * Math.PI * 2;
    const path = donutSlicePath(outerR, innerR, angle, angle + sweep);
    page.drawSvgPath(path, {
      x: cx,
      y: cy,
      color: item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!,
      borderColor: PDF_COLORS.white,
      borderWidth: active.length > 1 ? 0.9 : 0,
    });
    angle += sweep;
  });

  // Total centralizado no miolo da rosca
  const totalText = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(total);
  const totalSize = totalText.length > 5 ? 9 : 11;
  const tw = fonts.bold.widthOfTextAtSize(totalText, totalSize);
  page.drawText(totalText, { x: cx - tw / 2, y: cy + 1, size: totalSize, font: fonts.bold, color: PDF_COLORS.navy });
  const sub = "total";
  const sw = fonts.regular.widthOfTextAtSize(sub, 6.5);
  page.drawText(sub, { x: cx - sw / 2, y: cy - 9, size: 6.5, font: fonts.regular, color: PDF_COLORS.muted });

  // Legenda lateral
  const legendX = cx + outerR + 14;
  const legendMaxW = x + width - legendX - 10;
  const shown = active.slice(0, 6);
  const rowStep = Math.min(20, (height - 54) / Math.max(1, shown.length));
  shown.forEach((item, index) => {
    const rowY = yTop - 50 - index * rowStep;
    const pct = Math.round((item.value / total) * 100);
    const color = item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!;
    page.drawRectangle({ x: legendX, y: rowY - 1, width: 7, height: 7, color });
    const valueLabel = `${item.displayValue ?? item.value} (${pct}%)`;
    const vw = fonts.bold.widthOfTextAtSize(valueLabel, 7);
    const maxLabelW = Math.max(30, legendMaxW - vw - 14);
    let text = safePdfText(item.label);
    while (text.length > 3 && fonts.regular.widthOfTextAtSize(text, 7) > maxLabelW) {
      text = `${text.slice(0, -2)}…`;
    }
    page.drawText(safePdfText(text), { x: legendX + 10, y: rowY, size: 7, font: fonts.regular, color: PDF_COLORS.ink });
    page.drawText(safePdfText(valueLabel), {
      x: x + width - 10 - vw,
      y: rowY,
      size: 7,
      font: fonts.bold,
      color: PDF_COLORS.navy,
    });
  });
}

/** Gráfico de barras horizontais com ranking, valor e percentual. */
export function drawHorizontalBarChart(
  page: PDFPage,
  spec: ReportChartSpec,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  drawChartCardFrame(page, spec.title, spec.subtitle, x, yTop, width, height, fonts);
  const rows = spec.data.length ? spec.data.slice(0, 6) : [{ label: "Sem registros", value: 0, displayValue: "0" }];
  const max = Math.max(...rows.map((item) => item.value), 1);
  const total = rows.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  const rowHeight = Math.min(22, (height - 48) / rows.length);
  const labelWidth = Math.min(108, width * 0.42);
  const valueArea = 56;
  const barX = x + 11 + labelWidth;
  const barWidth = Math.max(36, width - labelWidth - valueArea - 22);

  rows.forEach((item, index) => {
    const rowY = yTop - 50 - index * rowHeight;
    let label = safePdfText(item.label);
    while (label.length > 3 && fonts.regular.widthOfTextAtSize(label, 7.2) > labelWidth - 6) {
      label = `${label.slice(0, -2)}...`;
    }
    page.drawText(label, { x: x + 11, y: rowY, size: 7.2, font: fonts.regular, color: PDF_COLORS.ink });
    page.drawRectangle({ x: barX, y: rowY - 1.5, width: barWidth, height: 8.5, color: PDF_COLORS.surface });
    if (item.value > 0) {
      page.drawRectangle({
        x: barX,
        y: rowY - 1.5,
        width: Math.max(3, (barWidth * item.value) / max),
        height: 8.5,
        color: item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!,
      });
    }
    const pct = total > 0 && !item.displayValue?.includes("R$") ? ` (${Math.round((item.value / total) * 100)}%)` : "";
    const valText = safePdfText(`${item.displayValue ?? item.value}${pct}`);
    const vw = fonts.bold.widthOfTextAtSize(valText, 7);
    page.drawText(valText, { x: x + width - 10 - vw, y: rowY, size: 7, font: fonts.bold, color: PDF_COLORS.navy });
  });
}

/** Gráfico de colunas verticais com linhas de grade e valores no topo. */
export function drawVerticalBarChart(
  page: PDFPage,
  spec: ReportChartSpec,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  drawChartCardFrame(page, spec.title, spec.subtitle, x, yTop, width, height, fonts);
  const items = spec.data.length ? spec.data.slice(0, 6) : [{ label: "Sem dados", value: 0, displayValue: "0" }];
  const max = Math.max(...items.map((item) => item.value), 1);

  const chartLeft = x + 14;
  const chartRight = x + width - 14;
  const chartBottom = yTop - height + 26;
  const chartTop = yTop - 48;
  const chartH = Math.max(40, chartTop - chartBottom);
  const chartW = chartRight - chartLeft;

  // 3 linhas horizontais de grade sutis
  for (let i = 0; i <= 2; i++) {
    const gy = chartBottom + (chartH * i) / 2;
    page.drawLine({
      start: { x: chartLeft, y: gy },
      end: { x: chartRight, y: gy },
      thickness: i === 0 ? 0.8 : 0.4,
      color: i === 0 ? PDF_COLORS.border : rgb(0.91, 0.93, 0.95),
    });
  }

  const slotW = chartW / items.length;
  const barW = Math.min(34, slotW * 0.56);

  items.forEach((item, index) => {
    const bx = chartLeft + index * slotW + (slotW - barW) / 2;
    const bh = item.value > 0 ? Math.max(4, (chartH * item.value) / max) : 0;
    const color = item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!;
    if (bh > 0) {
      page.drawRectangle({ x: bx, y: chartBottom, width: barW, height: bh, color });
    }
    const valText = safePdfText(item.displayValue ?? String(item.value));
    const vw = fonts.bold.widthOfTextAtSize(valText, 6.8);
    page.drawText(valText, {
      x: bx + barW / 2 - vw / 2,
      y: chartBottom + bh + 3,
      size: 6.8,
      font: fonts.bold,
      color: PDF_COLORS.navy,
    });
    let label = safePdfText(item.label);
    while (label.length > 3 && fonts.regular.widthOfTextAtSize(label, 6.6) > slotW - 4) {
      label = `${label.slice(0, -2)}..`;
    }
    const lw = fonts.regular.widthOfTextAtSize(label, 6.6);
    page.drawText(label, {
      x: bx + barW / 2 - lw / 2,
      y: chartBottom - 11,
      size: 6.6,
      font: fonts.regular,
      color: PDF_COLORS.ink,
    });
  });
}

/** Barra proporcional empilhada (100%) com legenda que quebra linha automaticamente. */
export function drawStackedBarChart(
  page: PDFPage,
  spec: ReportChartSpec,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  drawChartCardFrame(page, spec.title, spec.subtitle, x, yTop, width, height, fonts);
  const total = spec.data.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  const barX = x + 12;
  const barY = yTop - 54;
  const barW = width - 24;
  page.drawRectangle({ x: barX, y: barY, width: barW, height: 14, color: PDF_COLORS.surface });

  let cursor = barX;
  spec.data.forEach((item, index) => {
    const segW = total > 0 ? (barW * Math.max(0, item.value)) / total : 0;
    if (segW > 0) {
      page.drawRectangle({
        x: cursor,
        y: barY,
        width: segW,
        height: 14,
        color: item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!,
      });
      cursor += segW;
    }
  });

  // Legenda com quebra automática de linha
  let lx = barX;
  let ly = barY - 15;
  spec.data.forEach((item, index) => {
    const pct = total > 0 ? Math.round((Math.max(0, item.value) / total) * 100) : 0;
    const text = safePdfText(`${item.label}: ${item.displayValue ?? item.value} (${pct}%)`);
    const itemW = 14 + fonts.regular.widthOfTextAtSize(text, 7.2) + 12;
    if (lx + itemW > x + width - 10 && lx > barX) {
      lx = barX;
      ly -= 12;
    }
    page.drawRectangle({
      x: lx,
      y: ly - 0.5,
      width: 7,
      height: 7,
      color: item.color ?? CHART_PALETTE[index % CHART_PALETTE.length]!,
    });
    page.drawText(text, { x: lx + 10, y: ly, size: 7.2, font: fonts.regular, color: PDF_COLORS.ink });
    lx += itemW;
  });
}

export function drawReportChart(
  page: PDFPage,
  spec: ReportChartSpec,
  x: number,
  yTop: number,
  width: number,
  height: number,
  fonts: PdfFonts,
): void {
  if (spec.kind === "donut") return drawDonutChart(page, spec, x, yTop, width, height, fonts);
  if (spec.kind === "vertical-bar") return drawVerticalBarChart(page, spec, x, yTop, width, height, fonts);
  if (spec.kind === "stacked-bar") return drawStackedBarChart(page, spec, x, yTop, width, height, fonts);
  return drawHorizontalBarChart(page, spec, x, yTop, width, height, fonts);
}
