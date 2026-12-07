/**
 * Importa o PCA 2027 do CREF15 diretamente no Supabase.
 *
 * Cada item do documento gera material técnico, processo administrativo,
 * solicitação de compra e evento de origem. IDs estáveis tornam a execução
 * idempotente. Itens que aparecem em vermelho no PCA são mantidos em
 * rascunho, com a pendência de validação registrada no histórico.
 *
 * Uso:
 *   node scripts/import-pca-cref15-2027.mjs /caminho/PCA_2027_CREF15.docx
 *   node scripts/import-pca-cref15-2027.mjs --dry-run /caminho/PCA_2027_CREF15.docx
 */
import { createHash } from "crypto";
import { readFileSync } from "fs";
import { resolve } from "path";
import mammoth from "mammoth";
import { createClient } from "@supabase/supabase-js";

const COUNCIL_ID = "e3c25db1-29f4-4128-9a95-0fa3fa96baa7";
const ACTOR_ID = "31ddcba8-8df8-4dfc-8d2b-124e3e783935";
const YEAR = 2027;
const SUGGESTION_SEQUENCES = new Set([
  15, 16, 17, 29, 30, 31, 32, 41, 42, 43, 44, 45, 46, 48, 49, 54, 58, 59, 60, 61, 62,
]);
const GROUPS = [
  "Serviços jurídicos, administrativos e de apoio",
  "Tecnologia da informação e comunicação",
  "Sede, obras e segurança",
  "Frota",
  "Materiais",
  "Pessoas, comunicação e eventos",
];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function env() {
  return Object.fromEntries(
    readFileSync(resolve(process.cwd(), ".env.local"), "utf8")
      .split("\n")
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const i = line.indexOf("=");
        return [line.slice(0, i), line.slice(i + 1).replace(/^[\"']|[\"']$/g, "")];
      }),
  );
}

function stableId(label) {
  const hex = createHash("sha1").update(`warleysales-pca-cref15-2027:${label}`).digest("hex").slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function clean(value) {
  return String(value ?? "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/<br\s*\/?\s*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cells(row) {
  return [...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((match) => clean(match[1]));
}

async function readItems(documentPath) {
  const { value: html } = await mammoth.convertToHtml({ path: documentPath });
  const tables = [...html.matchAll(/<table>[\s\S]*?<\/table>/gi)].map((match) => match[0]);
  const items = [];

  for (const [tableIndex, table] of tables.slice(0, 6).entries()) {
    const rows = [...table.matchAll(/<tr>([\s\S]*?)<\/tr>/gi)].map((match) => cells(match[1]));
    for (const row of rows) {
      const sequence = Number(row[0]);
      if (!Number.isInteger(sequence) || sequence < 1 || row.length !== 7) continue;
      items.push({
        sequence,
        title: row[1],
        currentExpiry: row[2],
        method: row[3],
        estimatedRaw: row[4],
        plannedMonth: row[5],
        priority: row[6],
        group: GROUPS[tableIndex],
        isSuggestion: SUGGESTION_SEQUENCES.has(sequence),
      });
    }
  }

  items.sort((a, b) => a.sequence - b.sequence);
  if (items.length !== 62 || items[0]?.sequence !== 1 || items.at(-1)?.sequence !== 62) {
    throw new Error(`Foram lidos ${items.length} itens; o PCA do CREF15 deve conter os itens 1 a 62.`);
  }
  return items;
}

function estimatedValue(raw) {
  const value = clean(raw);
  if (!/^R\$\s*[\d.]+,\d{2}/.test(value)) return null;
  const normalized = value.match(/R\$\s*([\d.]+,\d{2})/)?.[1].replace(/\./g, "").replace(",", ".");
  return normalized ? Number(normalized) : null;
}

function plannedDate(month) {
  const normalized = clean(month).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const index = MONTHS.findIndex((name) => normalized.includes(name));
  return index < 0 ? null : `01/${String(index + 1).padStart(2, "0")}/${YEAR}`;
}

function materialUnit(item) {
  const lower = item.title.toLowerCase();
  return /material|m[oó]veis|eletro|combust[ií]vel|uniformes|[aá]gua mineral|extintores/.test(lower) ? "un" : "serv";
}

function note(item, value) {
  const planned = plannedDate(item.plannedMonth);
  return [
    `PCA 2027 CREF15, item ${item.sequence}.`,
    `Grupo: ${item.group}.`,
    `Classificação no documento: ${item.isSuggestion ? "sugestão em vermelho, a validar pela Presidência" : "contratação confirmada"}.`,
    `Vencimento atual: ${item.currentExpiry || "não informado"}.`,
    `Forma prevista: ${item.method || "não informada"}.`,
    `Valor do plano: ${item.estimatedRaw || "a estimar"}.`,
    value == null ? "Valor numérico não gravado porque o PCA não definiu montante fechado." : `Valor estimado gravado: R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}.`,
    planned ? `Mês previsto: ${planned}.` : `Mês previsto: ${item.plannedMonth || "não informado"}.`,
    item.isSuggestion ? "Manter em rascunho até a validação da Presidência." : "Demanda confirmada no PCA e encaminhada para condução do processo.",
  ].join(" ");
}

function assertOk(label, error) {
  if (error) throw new Error(`${label}: ${error.message}`);
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args[0] === "--dry-run";
  const pathArg = args.find((arg) => arg !== "--dry-run");
  if (!pathArg) throw new Error("Informe o caminho do arquivo PCA_2027_CREF15.docx.");

  const items = await readItems(resolve(pathArg));
  const confirmed = items.filter((item) => !item.isSuggestion).length;
  console.log(`PCA CREF15 2027: ${items.length} itens (${confirmed} confirmados e ${items.length - confirmed} sugestões).`);
  if (dryRun) return;

  const config = env();
  const supabase = createClient(config.NEXT_PUBLIC_SUPABASE_URL, config.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  for (const item of items) {
    const idPart = String(item.sequence).padStart(3, "0");
    const processId = stableId(`process:${item.sequence}`);
    const requestId = stableId(`request:${item.sequence}`);
    const materialId = stableId(`material:${item.sequence}`);
    const requestItemId = stableId(`request-item:${item.sequence}`);
    const value = estimatedValue(item.estimatedRaw);
    const status = item.isSuggestion ? "rascunho" : "enviada";
    const createdAt = new Date(Date.UTC(2026, 11, 1, 12, 0, item.sequence)).toISOString();

    let result = await supabase.from("materials").upsert(
      { id: materialId, code: `PCA-CREF15-2027-${idPart}`, name: item.title, unit: materialUnit(item), active: true },
      { onConflict: "id" },
    );
    assertOk(`material ${idPart}`, result.error);

    result = await supabase.from("administrative_processes").upsert(
      {
        id: processId,
        council_id: COUNCIL_ID,
        sequence: item.sequence,
        year: YEAR,
        number: `${item.sequence}/${YEAR}`,
        title: item.title,
        status: "em_andamento",
        estimated_value: value,
        created_by: ACTOR_ID,
        created_at: createdAt,
        closing_report_registered: false,
      },
      { onConflict: "id" },
    );
    assertOk(`processo ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_requests").upsert(
      {
        id: requestId,
        council_id: COUNCIL_ID,
        title: item.title,
        status,
        process_id: processId,
        estimated_value: value,
        created_by: ACTOR_ID,
        created_at: createdAt,
      },
      { onConflict: "id" },
    );
    assertOk(`solicitação ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_request_items").upsert(
      { id: requestItemId, request_id: requestId, material_id: materialId, quantity: 1, ata_item_id: null, received_total: 0 },
      { onConflict: "id" },
    );
    assertOk(`item da solicitação ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_request_events").upsert(
      {
        request_id: requestId,
        position: 0,
        from_status: null,
        to_status: status,
        actor_id: ACTOR_ID,
        at: createdAt,
        note: note(item, value),
      },
      { onConflict: "request_id,position" },
    );
    assertOk(`histórico ${item.sequence}/${YEAR}`, result.error);
  }

  const { error } = await supabase
    .from("councils")
    .update({
      institutional_info:
        "Conselho Regional de Educação Física da 15ª Região (Piauí). PCA 2027 importado do documento oficial: 62 itens, com 41 confirmados enviados para análise e 21 sugestões em rascunho até validação da Presidência.",
      updated_at: new Date().toISOString(),
    })
    .eq("id", COUNCIL_ID);
  assertOk("atualização do conselho", error);
  console.log("Importação concluída.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
