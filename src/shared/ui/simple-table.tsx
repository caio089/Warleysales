"use client";

import { ContextualLink } from "./contextual-link";
import type { ReactNode } from "react";
import { formatCurrency, formatNumber } from "@/shared/lib/format";
import { formatDateOnly, formatDateTimeFortaleza } from "@/shared/lib/time";
import { DataTable, type DataTableColumn } from "./data-table";
import type { FilterDefinition } from "./data-table-logic";
import { ProgressBar } from "./progress-bar";
import { StatusBadge } from "./status-badge";
import {
  ACTIVE_STATUS,
  ATA_STATUS,
  COMPLETION_STATUS,
  MEETING_STATUS,
  ORDER_STATUS,
  STOCK_HOLD_STATUS,
  presentationOf,
  PROCESS_STATUS,
  REQUEST_STATUS,
  STOCK_LEVEL,
  TRANSFER_STATUS,
} from "./status-presentation";

const DICTIONARIES = {
  process: PROCESS_STATUS,
  request: REQUEST_STATUS,
  transfer: TRANSFER_STATUS,
  meeting: MEETING_STATUS,
  stock: STOCK_LEVEL,
  completion: COMPLETION_STATUS,
  order: ORDER_STATUS,
  hold: STOCK_HOLD_STATUS,
  ata: ATA_STATUS,
  active: ACTIVE_STATUS,
} as const;

export type StatusDictionary = keyof typeof DICTIONARIES;

type Cell = string | number | null;
export type SimpleRow = { id: string } & Record<string, Cell>;

/** Coluna 100% serializável (pode ser criada em Server Components). */
export interface SimpleColumn {
  key: string;
  header: string;
  kind?: "text" | "number" | "currency" | "percent" | "date" | "datetime" | "status" | "progress" | "link";
  dictionary?: StatusDictionary;
  /** Para kind "link": chave da linha que contém o href. */
  hrefKey?: string;
  sortable?: boolean;
}

interface SimpleFilter {
  key: string;
  label: string;
  dictionary?: StatusDictionary;
  /** Ordem preferida. O que não estiver na lista vai para o fim, em ordem alfabética. */
  optionOrder?: readonly string[];
}

interface SimpleTableProps {
  caption: string;
  rows: SimpleRow[];
  columns: SimpleColumn[];
  /** Filtros por valor exato de uma coluna. A coluna não precisa aparecer na tabela. */
  filterKeys?: SimpleFilter[];
  pageSize?: number;
  queryKey?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
}

function orderedFilterValues(values: string[], optionOrder?: readonly string[]): string[] {
  if (!optionOrder?.length) return [...values].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const rank = new Map(optionOrder.map((value, index) => [value, index]));
  return [...values].sort((a, b) => {
    const left = rank.get(a) ?? optionOrder.length;
    const right = rank.get(b) ?? optionOrder.length;
    if (left !== right) return left - right;
    return a.localeCompare(b, "pt-BR");
  });
}

function renderCell(column: SimpleColumn, row: SimpleRow) {
  const value = row[column.key];
  if (value === null || value === undefined || value === "") return "—";
  switch (column.kind) {
    case "number": return formatNumber(Number(value));
    case "currency": return formatCurrency(Number(value));
    case "percent": return `${Number(value).toFixed(2).replace(".", ",")}%`;
    case "date": return formatDateOnly(String(value));
    case "datetime": return formatDateTimeFortaleza(String(value));
    case "status": {
      const p = presentationOf(DICTIONARIES[column.dictionary ?? "process"], String(value));
      return <StatusBadge label={p.label} tone={p.tone} />;
    }
    case "progress": return <ProgressBar value={Number(value)} label={column.header} className="min-w-32" />;
    case "link": {
      const href = column.hrefKey ? row[column.hrefKey] : null;
      return href ? <ContextualLink href={String(href)} className="font-medium text-primary underline-offset-4 transition-colors hover:text-highlight hover:underline">{String(value)}</ContextualLink> : String(value);
    }
    default: return String(value);
  }
}

function columnCellClasses(kind?: SimpleColumn["kind"]): { className?: string; headerClassName?: string } {
  switch (kind) {
    case "number":
    case "currency":
    case "percent":
      return {
        className: "px-4 py-3 text-right tabular-nums whitespace-nowrap",
        headerClassName: "text-right",
      };
    case "date":
    case "datetime":
      return {
        className: "px-4 py-3 tabular-nums whitespace-nowrap text-muted-foreground",
      };
    case "status":
      return {
        className: "px-4 py-3 whitespace-nowrap",
      };
    case "progress":
      return {
        className: "px-4 py-3 min-w-36",
      };
    default:
      return {
        className: "px-4 py-3 min-w-0",
      };
  }
}

/** Tabela de leitura com busca/ordenação/paginação, configurada apenas por dados serializáveis. */
export function SimpleTable({ caption, rows, columns, filterKeys = [], pageSize, queryKey, emptyTitle, emptyDescription, emptyAction }: SimpleTableProps) {
  const tableColumns: DataTableColumn<SimpleRow>[] = columns.map((c) => {
    const layout = columnCellClasses(c.kind);
    return {
      key: c.key,
      header: c.header,
      accessor: (row) => row[c.key],
      render: (row) => renderCell(c, row),
      sortable: c.sortable ?? true,
      className: layout.className,
      headerClassName: layout.headerClassName,
    };
  });

  const filters: FilterDefinition<SimpleRow>[] = filterKeys.map((f) => {
    const values = orderedFilterValues(
      [...new Set(rows.map((r) => String(r[f.key] ?? "")).filter(Boolean))],
      f.optionOrder,
    );
    return {
      id: f.key,
      label: f.label,
      accessor: (row) => String(row[f.key] ?? ""),
      options: values.map((v) => ({ value: v, label: f.dictionary ? presentationOf(DICTIONARIES[f.dictionary], v).label : v })),
    };
  });

  return <DataTable caption={caption} data={rows} columns={tableColumns} getRowId={(r) => r.id} filters={filters} pageSize={pageSize} queryKey={queryKey} emptyTitle={emptyTitle} emptyDescription={emptyDescription} emptyAction={emptyAction} />;
}
