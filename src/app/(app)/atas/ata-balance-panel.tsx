import type { AtaView } from "@/modules/atas/service";
import { formatCurrency, formatNumber } from "@/shared/lib/format";

export interface AtaBalanceRow {
  itemId: string;
  materialId?: string | null;
  description: string;
  materialLabel: string;
  registered: number;
  committed: number;
  balance: number;
  unitPrice: number;
}

export function buildAtaBalanceRows(view: AtaView, materialLabels: Record<string, string>): AtaBalanceRow[] {
  const prices = new Map(view.ata.items.map((item) => [item.id, item.unitPrice]));
  return view.items.map((row) => ({
    itemId: row.itemId,
    materialId: row.materialId,
    description: row.description,
    materialLabel: row.materialId ? materialLabels[row.materialId] ?? "—" : "—",
    registered: row.balance.registered,
    committed: row.balance.committed,
    balance: row.balance.balance,
    unitPrice: prices.get(row.itemId) ?? 0,
  }));
}

export function AtaBalancePanel({ headingId, items, isDraft }: {
  headingId: string;
  items: AtaBalanceRow[];
  isDraft: boolean;
}) {
  const totalRegistered = items.reduce((sum, row) => sum + row.registered, 0);
  const totalCommitted = items.reduce((sum, row) => sum + row.committed, 0);
  const totalBalance = items.reduce((sum, row) => sum + row.balance, 0);
  return (
    <section aria-labelledby={headingId} className="rounded-2xl border border-border/70 bg-card p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id={headingId} className="font-heading text-lg font-semibold text-primary">
            Saldo por item
          </h2>
          <p className="text-sm text-muted-foreground">
            Registrada − comprometida = saldo. {isDraft ? "No rascunho o saldo ainda não é consumido." : "Pedidos aprovados consomem este saldo."}
          </p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-muted/40 px-4 py-3">
          <p className="text-xs font-medium text-muted-foreground">Registrada</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">{formatNumber(totalRegistered)}</p>
        </div>
        <div className="rounded-xl bg-amber-50 px-4 py-3 ring-1 ring-amber-200/70 dark:bg-amber-500/15 dark:ring-amber-500/25">
          <p className="text-xs font-medium text-amber-800/90 dark:text-amber-300">Comprometida</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-amber-800 dark:text-amber-200">{formatNumber(totalCommitted)}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-emerald-200/70 dark:bg-emerald-500/15 dark:ring-emerald-500/25">
          <p className="text-xs font-medium text-emerald-800/90 dark:text-emerald-300">Saldo</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-200">{formatNumber(totalBalance)}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/60">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Itens da ata com quantidades, valores e saldo</caption>
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Item</th>
              <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Material</th>
              <th className="px-3 py-2.5 text-right font-semibold whitespace-nowrap">Qtd</th>
              <th className="px-3 py-2.5 text-right font-semibold whitespace-nowrap">Unitário</th>
              <th className="px-3 py-2.5 text-right font-semibold whitespace-nowrap">Total</th>
              <th className="px-3 py-2.5 text-right font-semibold whitespace-nowrap">Comprometida</th>
              <th className="px-3 py-2.5 text-right font-semibold whitespace-nowrap">Saldo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-center text-sm text-muted-foreground">
                  Nenhum item registrado nesta ata.
                </td>
              </tr>
            ) : items.map((row) => (
              <tr key={row.itemId} className="hover:bg-muted/30">
                <td className="px-3 py-3 font-medium text-foreground">{row.description}</td>
                <td className="px-3 py-3 text-muted-foreground">
                  {row.materialLabel}
                </td>
                <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap">{formatNumber(row.registered)}</td>
                <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap">{formatCurrency(row.unitPrice)}</td>
                <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap font-medium">{formatCurrency(row.registered * row.unitPrice)}</td>
                <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap text-amber-800 dark:text-amber-300">{formatNumber(row.committed)}</td>
                <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap font-semibold text-emerald-700 dark:text-emerald-400">
                  {formatNumber(row.balance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
