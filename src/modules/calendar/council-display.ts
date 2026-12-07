/** Classes Tailwind para a faixa/cartão do evento — cor estável por órgão. */
export const COUNCIL_TONE_CRC = "border-teal-600 bg-teal-500/15 dark:bg-teal-500/20";
export const COUNCIL_TONE_CREF = "border-indigo-600 bg-indigo-500/15 dark:bg-indigo-500/20";

const OTHER_COUNCIL_TONES = [
  "border-violet-600 bg-violet-500/15 dark:bg-violet-500/20",
  "border-amber-600 bg-amber-500/15 dark:bg-amber-500/20",
  "border-rose-600 bg-rose-500/15 dark:bg-rose-500/20",
  "border-cyan-600 bg-cyan-500/15 dark:bg-cyan-500/20",
  "border-lime-600 bg-lime-500/15 dark:bg-lime-500/20",
  "border-fuchsia-600 bg-fuchsia-500/15 dark:bg-fuchsia-500/20",
  "border-orange-600 bg-orange-500/15 dark:bg-orange-500/20",
  "border-sky-600 bg-sky-500/15 dark:bg-sky-500/20",
] as const;

function normalizeAcronym(acronym: string) {
  return acronym.trim().toUpperCase();
}

/** Sigla curta exibida no topo do cartão (CREF, CRC ou sigla completa do órgão). */
export function councilShortLabel(acronym: string): string {
  const upper = normalizeAcronym(acronym);
  if (upper.startsWith("CREF")) return "CREF";
  if (upper.startsWith("CRC")) return "CRC";
  return acronym.trim() || "Órgão";
}

function stableToneIndex(councilId: string): number {
  let hash = 0;
  for (let i = 0; i < councilId.length; i += 1) {
    hash = (hash * 31 + councilId.charCodeAt(i)) >>> 0;
  }
  return hash % OTHER_COUNCIL_TONES.length;
}

export function councilToneClasses(acronym: string, councilId: string): string {
  const upper = normalizeAcronym(acronym);
  if (upper.startsWith("CRC")) return COUNCIL_TONE_CRC;
  if (upper.startsWith("CREF")) return COUNCIL_TONE_CREF;
  return OTHER_COUNCIL_TONES[stableToneIndex(councilId)];
}