/**
 * Importa o PCA 2027 de São Francisco de Assis (SFAPI) e do CRQ18.
 * Cada documento só pode gravar no conselho correspondente.
 * IDs estáveis tornam a execução idempotente.
 *
 * Uso:
 *   node scripts/import-pca-orgs-2027.mjs --dry-run --sfapi arquivo.docx --crq18 arquivo.docx
 *   node scripts/import-pca-orgs-2027.mjs --sfapi arquivo.docx --crq18 arquivo.docx
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";

const ACTOR_ID = "31ddcba8-8df8-4dfc-8d2b-124e3e783935";
const YEAR = 2027;

const ORGS = {
  sfapi: {
    key: "sfapi",
    councilId: "65eac36e-5ab1-4e09-adcb-045184cc4d87",
    acronym: "SFAPI",
    noteLabel: "SFAPI",
    codePrefix: "PCA-SFAPI-2027",
    idSalt: "warleysales-pca-sfapi-2027",
    expectedCount: 77,
    suggestions: [18, 19, 20, 27, 28, 29, 37, 38, 51, 52, 53, 60, 61, 71, 72, 77],
    documentMarks: ["Francisco de Assis"],
    forbiddenMarks: ["CRQ-XVIII", "Conselho Regional de Química"],
    institutionalInfo:
      "Município de São Francisco de Assis do Piauí. PCA 2027 importado do documento oficial: 77 itens, com as contratações confirmadas enviadas para análise e as sugestões em vermelho em rascunho.",
  },
  crq18: {
    key: "crq18",
    councilId: "cd49a42e-f372-4a23-b5ff-35414ab7eab1",
    acronym: "CRQ18",
    noteLabel: "CRQ18",
    codePrefix: "PCA-CRQ18-2027",
    idSalt: "warleysales-pca-crq18-2027",
    expectedCount: 53,
    suggestions: [9, 10, 11, 12, 13, 14, 19, 20, 21, 22, 23, 24, 25, 26, 33, 34, 35, 36, 37, 41, 44, 45, 46, 48, 49, 50, 51, 52, 53],
    documentMarks: ["Química", "CRQ"],
    forbiddenMarks: ["Francisco de Assis"],
    institutionalInfo:
      "Conselho Regional de Química da 18ª Região (CRQ-XVIII/PI). PCA 2027 importado do documento oficial: 53 itens, com as contratações confirmadas enviadas para análise e as sugestões em vermelho em rascunho.",
  },
};

const STRONG_SERVICE =
  /m[aã]o de obra|terceiriz|assessoria|consultoria|loca[cç][aã]o|manuten[cç][aã]o|seguro|hospedagem|software|link |agenciamento|est[aá]gio|concurso|publica[cç][aã]o|passag|energia el[eé]trica|[aá]gua|esgoto|telefonia|internet|servi[cç]o|licen[cç]a|plataforma|cerimonial|coleta|res[ií]duo|medicina|seguran[cç]a|inscri[cç][aã]o|obra|reforma|fiscaliza|transporte|merenda|capacit|dedetiza|extintor|rastreamento|credenciamento|funeral|cesta|fardamento|g[aá]s de cozinha|oxig[eê]nio|ambul[aâ]ncia/i;
const MATERIAL_SIGNAL =
  /material|medicamento|g[eê]neros|combust[ií]vel|pneu|mobili|m[oó]veis|utens[ií]lio|tablet|livro|equipamento|epi|água mineral|agua mineral|alimento|verdura|fruta|malharia|gráfico|esportivo|informática|hidráulico|elétrico/i;

function env() {
  return Object.fromEntries(
    readFileSync(resolve(process.cwd(), ".env.local"), "utf8")
      .split("\n")
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index), line.slice(index + 1).replace(/^["']|["']$/g, "")];
      }),
  );
}

export function stableId(salt, label) {
  const hex = createHash("sha1").update(`${salt}:${label}`).digest("hex").slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function clean(value) {
  return String(value ?? "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function blockText(xml) {
  return clean([...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((match) => match[1]).join(" "));
}

function isSuggestionRow(rowXml) {
  const colors = [...rowXml.matchAll(/<w:color[^>]*w:val="([^"]+)"/g)].map((match) => match[1].toUpperCase());
  return colors.some((color) => color === "C00000" || color === "FF0000");
}

/** Lê as tabelas de contratação do PCA. A cor vermelha marca sugestão. */
export function readPcaItems(documentPath, org) {
  const xml = execFileSync("unzip", ["-p", documentPath, "word/document.xml"], {
    maxBuffer: 20_000_000,
  }).toString("utf8");
  const plain = blockText(xml);
  for (const mark of org.documentMarks) {
    if (!plain.toLowerCase().includes(mark.toLowerCase())) {
      throw new Error(`O arquivo não é o PCA de ${org.acronym}: não encontrei “${mark}”.`);
    }
  }
  for (const mark of org.forbiddenMarks) {
    if (plain.toLowerCase().includes(mark.toLowerCase())) {
      throw new Error(`O arquivo de ${org.acronym} contém “${mark}”. Os processos não foram misturados.`);
    }
  }

  let group = "Não informado";
  const items = [];
  const chunks = [...xml.matchAll(/<w:p(?:\s|>)[\s\S]*?<\/w:p>|<w:tbl(?:\s|>)[\s\S]*?<\/w:tbl>/g)].map((match) => match[0]);
  for (const chunk of chunks) {
    if (chunk.startsWith("<w:p")) {
      const text = blockText(chunk);
      if (/^[A-G]\.\s+\S/.test(text) && text.length < 120) group = text;
      continue;
    }
    if (!chunk.startsWith("<w:tbl")) continue;
    const rows = [...chunk.matchAll(/<w:tr(?:\s|>)[\s\S]*?<\/w:tr>/g)].map((match) => match[0]);
    if (rows.length === 0) continue;
    const header = [...rows[0].matchAll(/<w:tc(?:\s|>)[\s\S]*?<\/w:tc>/g)].map((match) => blockText(match[0]));
    if (header[0] !== "Nº" || header[1] !== "Objeto") continue;
    for (const row of rows.slice(1)) {
      const cells = [...row.matchAll(/<w:tc(?:\s|>)[\s\S]*?<\/w:tc>/g)].map((match) => blockText(match[0]));
      const sequence = Number(cells[0]);
      if (!Number.isInteger(sequence) || sequence < 1 || cells.length < 7) continue;
      items.push({
        sequence,
        title: cells[1],
        currentExpiry: cells[2] || "—",
        method: cells[3] || "não informada",
        estimatedRaw: cells[4] || "a estimar",
        plannedMonth: cells[5] || "A definir",
        priority: cells[6] || "Não informada",
        group,
        isSuggestion: isSuggestionRow(row),
      });
    }
  }

  items.sort((left, right) => left.sequence - right.sequence);
  const sequences = items.map((item) => item.sequence);
  const unique = new Set(sequences);
  if (items.length !== org.expectedCount || unique.size !== org.expectedCount || sequences[0] !== 1 || sequences.at(-1) !== org.expectedCount) {
    throw new Error(`${org.acronym}: eram esperados os itens 1 a ${org.expectedCount} e foram lidos ${items.length}.`);
  }
  const suggestions = items.filter((item) => item.isSuggestion).map((item) => item.sequence);
  const expected = org.suggestions.join(",");
  if (suggestions.join(",") !== expected) {
    throw new Error(`${org.acronym}: sugestões lidas [${suggestions.join(",")}] diferem do documento [${expected}].`);
  }
  return items;
}

export function closedEstimatedValue(raw) {
  const value = clean(raw);
  if (!/^(até\s+)?R\$\s*[\d.]+,\d{2}/i.test(value)) return null;
  const normalized = value.match(/R\$\s*([\d.]+,\d{2})/)?.[1].replace(/\./g, "").replace(",", ".");
  if (!normalized) return null;
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : null;
}

function natureza(title) {
  if (MATERIAL_SIGNAL.test(title) && !STRONG_SERVICE.test(title)) return "Apenas materiais";
  if (STRONG_SERVICE.test(title)) return "Serviços e mão de obra";
  return "Não informado";
}

function materialUnit(title, kind) {
  return kind === "Apenas materiais" ? "un" : "serv";
}

export function buildNote(org, item, value) {
  const kind = natureza(item.title);
  const valueText = value == null ? "a estimar" : value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const valueReading = value == null
    ? "Valor estimado não gravado: o plano não trouxe valor numérico fechado."
    : `Valor estimado gravado: ${valueText}.`;
  return [
    `PCA 2027 ${org.noteLabel}, item ${item.sequence}.`,
    `Grupo: ${item.group}.`,
    `Prioridade ${item.priority}.`,
    `Mês previsto: ${item.plannedMonth}.`,
    `Vencimento atual: ${item.currentExpiry}.`,
    `Forma prevista: ${item.method}.`,
    `Valor no plano: ${item.estimatedRaw}.`,
    valueReading,
    "A quantidade 1 é só o marcador desta contratação.",
    "Não é saldo de estoque.",
    `Natureza: ${kind}.`,
    item.isSuggestion
      ? "Classificação: sugestão em vermelho, a validar pelo órgão."
      : "Classificação: contratação confirmada no PCA.",
  ].join(" ");
}

function assertOk(label, error) {
  if (error) throw new Error(`${label}: ${error.message}`);
}

function parseArgs(argv) {
  const args = { dryRun: false, paths: {} };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--sfapi" || arg === "--crq18") {
      const path = argv[index + 1];
      if (!path) throw new Error(`Informe o arquivo depois de ${arg}.`);
      args.paths[arg.slice(2)] = resolve(path);
      index += 1;
    } else {
      throw new Error(`Argumento não reconhecido: ${arg}`);
    }
  }
  if (!args.paths.sfapi || !args.paths.crq18) {
    throw new Error("Informe --sfapi e --crq18 com os dois arquivos do PCA.");
  }
  return args;
}

async function importOrg(supabase, org, items) {
  const { data: council, error: councilReadError } = await supabase
    .from("councils")
    .select("id, acronym")
    .eq("id", org.councilId)
    .single();
  assertOk(`leitura do conselho ${org.acronym}`, councilReadError);
  if (council.acronym !== org.acronym) {
    throw new Error(`O conselho ${org.councilId} é ${council.acronym}, não ${org.acronym}. Importação interrompida.`);
  }

  for (const item of items) {
    const idPart = String(item.sequence).padStart(3, "0");
    const processId = stableId(org.idSalt, `process:${item.sequence}`);
    const requestId = stableId(org.idSalt, `request:${item.sequence}`);
    const materialId = stableId(org.idSalt, `material:${item.sequence}`);
    const requestItemId = stableId(org.idSalt, `request-item:${item.sequence}`);
    const value = closedEstimatedValue(item.estimatedRaw);
    const kind = natureza(item.title);
    const status = item.isSuggestion ? "rascunho" : "enviada";
    const createdAt = new Date(Date.UTC(2026, 11, 10, 12, 0, 0) + item.sequence * 1000).toISOString();
    const code = `${org.codePrefix}-${idPart}`;
    const note = buildNote(org, item, value);
    if (!note.startsWith(`PCA 2027 ${org.noteLabel}, item ${item.sequence}.`)) {
      throw new Error(`Nota do item ${item.sequence} não ficou presa ao ${org.acronym}.`);
    }

    let result = await supabase.from("materials").upsert(
      { id: materialId, code, name: item.title, unit: materialUnit(item.title, kind), active: true },
      { onConflict: "id" },
    );
    assertOk(`material ${code}`, result.error);

    result = await supabase.from("administrative_processes").upsert(
      {
        id: processId,
        council_id: org.councilId,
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
    assertOk(`processo ${org.acronym} ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_requests").upsert(
      {
        id: requestId,
        council_id: org.councilId,
        title: item.title,
        status,
        process_id: processId,
        estimated_value: value,
        created_by: ACTOR_ID,
        created_at: createdAt,
      },
      { onConflict: "id" },
    );
    assertOk(`solicitação ${org.acronym} ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_request_items").upsert(
      { id: requestItemId, request_id: requestId, material_id: materialId, quantity: 1, ata_item_id: null, received_total: 0 },
      { onConflict: "id" },
    );
    assertOk(`item ${org.acronym} ${item.sequence}/${YEAR}`, result.error);

    result = await supabase.from("purchase_request_events").upsert(
      {
        request_id: requestId,
        position: 0,
        from_status: null,
        to_status: status,
        actor_id: ACTOR_ID,
        at: createdAt,
        note,
      },
      { onConflict: "request_id,position" },
    );
    assertOk(`histórico ${org.acronym} ${item.sequence}/${YEAR}`, result.error);
  }

  const { error } = await supabase
    .from("councils")
    .update({ institutional_info: org.institutionalInfo, updated_at: new Date().toISOString() })
    .eq("id", org.councilId)
    .eq("acronym", org.acronym);
  assertOk(`atualização de ${org.acronym}`, error);
}

async function confirmIsolation(supabase) {
  for (const org of Object.values(ORGS)) {
    const other = Object.values(ORGS).find((candidate) => candidate.key !== org.key);
    const { count, error } = await supabase
      .from("administrative_processes")
      .select("id", { count: "exact", head: true })
      .eq("council_id", org.councilId)
      .eq("year", YEAR);
    assertOk(`contagem ${org.acronym}`, error);
    if (count !== org.expectedCount) {
      throw new Error(`${org.acronym} ficou com ${count} processos; o esperado é ${org.expectedCount}.`);
    }
    const { data: requests, error: requestError } = await supabase
      .from("purchase_requests")
      .select("id")
      .eq("council_id", org.councilId);
    assertOk(`solicitações ${org.acronym}`, requestError);
    const ids = (requests ?? []).map((request) => request.id);
    const { data: ownNotes, error: ownError } = await supabase
      .from("purchase_request_events")
      .select("request_id")
      .in("request_id", ids)
      .ilike("note", `PCA 2027 ${org.noteLabel}, item%`);
    assertOk(`notas ${org.acronym}`, ownError);
    if ((ownNotes ?? []).length !== org.expectedCount) {
      throw new Error(`${org.acronym} ficou com ${ownNotes?.length ?? 0} notas do próprio PCA.`);
    }
    const { data: foreign, error: foreignError } = await supabase
      .from("purchase_request_events")
      .select("request_id")
      .in("request_id", ids)
      .ilike("note", `%PCA 2027 ${other.noteLabel}%`);
    assertOk(`conferência cruzada ${org.acronym}`, foreignError);
    if ((foreign ?? []).length > 0) {
      throw new Error(`${org.acronym} recebeu nota do ${other.acronym}.`);
    }
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const loaded = Object.values(ORGS).map((org) => {
    const items = readPcaItems(args.paths[org.key], org);
    const confirmed = items.filter((item) => !item.isSuggestion).length;
    console.log(`${org.acronym}: ${items.length} itens (${confirmed} confirmados, ${items.length - confirmed} sugestões).`);
    return { org, items };
  });
  const sfapiIds = new Set(loaded[0].items.map((item) => stableId(loaded[0].org.idSalt, `process:${item.sequence}`)));
  for (const item of loaded[1].items) {
    if (sfapiIds.has(stableId(loaded[1].org.idSalt, `process:${item.sequence}`))) {
      throw new Error("Os IDs dos dois órgãos colidiram. Importação interrompida.");
    }
  }
  if (args.dryRun) return;

  const config = env();
  const supabase = createClient(config.NEXT_PUBLIC_SUPABASE_URL, config.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  for (const { org, items } of loaded) {
    await importOrg(supabase, org, items);
    console.log(`${org.acronym} gravado em ${org.councilId}.`);
  }
  await confirmIsolation(supabase);
  console.log("Importação conferida: SFAPI e CRQ18 não compartilham processos.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
