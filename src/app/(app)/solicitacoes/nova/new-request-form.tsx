"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createRequestFormAction } from "@/modules/purchases/actions";
import type { ExtractedPurchaseRequest } from "@/modules/purchases/request-extraction";
import { FormField } from "@/shared/ui/form-field";
import { ActionForm } from "@/shared/ui/forms/action-form";
import { CurrencyField, SelectField, TextField } from "@/shared/ui/forms/fields";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };
type MaterialSuggestion = { name: string; unit: string };
type RequestItemRow = { id: string; description: string; quantity: string; unit: string };

const ACCEPTED =
  ".xlsx,.docx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function createRow(seed?: Partial<Omit<RequestItemRow, "id">>): RequestItemRow {
  return {
    id: `row-${Math.random().toString(36).slice(2, 10)}`,
    description: seed?.description ?? "",
    quantity: seed?.quantity ?? "",
    unit: seed?.unit ?? "un",
  };
}

export function NewRequestForm({
  councils,
  materials = [],
  defaultCouncilId,
  lockCouncil = false,
}: {
  councils: Option[];
  /** Materiais já cadastrados no catálogo para evitar duplicação por digitação. */
  materials?: MaterialSuggestion[];
  /** Órgão já conhecido (painel do CRQ ou único vínculo do usuário). */
  defaultCouncilId?: string;
  /** Quando true, o órgão não aparece no formulário — vai oculto no submit. */
  lockCouncil?: boolean;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [reading, setReading] = useState(false);
  const [message, setMessage] = useState("");
  const [extracted, setExtracted] = useState<ExtractedPurchaseRequest | null>(null);
  /** Remonta o formulário após a importação, para os defaultValue entrarem. */
  const [formKey, setFormKey] = useState(0);
  const [rows, setRows] = useState<RequestItemRow[]>(() => [createRow()]);

  const unitByMaterialName = useMemo(() => {
    const map = new Map<string, string>();
    for (const material of materials) {
      map.set(material.name.trim().toLocaleLowerCase("pt-BR"), material.unit);
    }
    return map;
  }, [materials]);

  const lockedCouncilId =
    lockCouncil && defaultCouncilId && councils.some((council) => council.value === defaultCouncilId)
      ? defaultCouncilId
      : null;
  const lockedCouncilLabel = lockedCouncilId
    ? councils.find((council) => council.value === lockedCouncilId)?.label
    : null;

  async function readDocument() {
    if (!file) return;
    const lower = file.name.toLowerCase();
    if ((!lower.endsWith(".xlsx") && !lower.endsWith(".docx")) || file.size > 10 * 1024 * 1024) {
      setMessage("Selecione um Excel (.xlsx) ou Word (.docx) de até 10 MB.");
      return;
    }
    setReading(true);
    setMessage("");
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/purchases/extract-request", { method: "POST", body });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Falha na leitura do arquivo.");
      const fields = payload.fields as ExtractedPurchaseRequest;
      setExtracted(fields);
      setRows(
        fields.items.length > 0
          ? fields.items.map((item) =>
              createRow({
                description: item.description ?? "",
                quantity: item.quantity != null ? String(item.quantity) : "",
                unit: item.unit ?? "un",
              }),
            )
          : [createRow()],
      );
      setFormKey((current) => current + 1);
      const viaTemplate = payload.source === "template";
      const kindLabel = payload.kind === "xlsx" ? "planilha" : "documento Word";
      setMessage(
        `${kindLabel[0].toUpperCase()}${kindLabel.slice(1)} lida${viaTemplate ? " pelo modelo" : " com IA"}: ${fields.items.length} item(ns) preenchidos. Confira antes de salvar.` +
          (payload.truncated ? " Arquivo longo: apenas o início foi analisado." : ""),
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Falha na leitura do arquivo.");
    } finally {
      setReading(false);
    }
  }

  function updateRow(id: string, patch: Partial<Omit<RequestItemRow, "id">>) {
    setRows((current) =>
      current.map((row) => {
        if (row.id !== id) return row;
        const next = { ...row, ...patch };
        if (patch.description !== undefined) {
          const matchedUnit = unitByMaterialName.get(patch.description.trim().toLocaleLowerCase("pt-BR"));
          if (matchedUnit && (row.unit === "un" || !row.unit.trim())) {
            next.unit = matchedUnit;
          }
        }
        return next;
      }),
    );
  }

  return (
    <div className="space-y-6">
      <section className="space-y-3 rounded-lg border border-border p-4" aria-label="Importar solicitação">
        <h2 className="font-medium">Cadastrar vários itens de uma vez</h2>
        <p className="text-sm text-muted-foreground">
          Baixe o modelo Excel (aba Solicitação + Instruções) ou Word, preencha o Título e a tabela Item / Quantidade / Unidade
          com quantas linhas quiser e envie de volta. O sistema compara as colunas e preenche o formulário. Nada é gravado antes da sua conferência.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="/api/purchases/request-template?format=xlsx"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Baixar modelo Excel
          </a>
          <a
            href="/api/purchases/request-template?format=docx"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Baixar modelo Word
          </a>
        </div>
        <input
          type="file"
          accept={ACCEPTED}
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="block w-full text-sm"
        />
        <Button type="button" variant="outline" disabled={!file || reading} onClick={readDocument}>
          {reading ? "Lendo arquivo…" : "Importar e preencher"}
        </Button>
        {message ? <p role="status" className="text-sm text-muted-foreground">{message}</p> : null}
      </section>

      <div className="surface-card w-full max-w-5xl p-4 sm:p-6">
        <ActionForm
          key={formKey}
          action={createRequestFormAction}
          submitLabel="Salvar e enviar para aprovação"
          hiddenFields={lockedCouncilId ? { councilId: lockedCouncilId } : undefined}
        >
          {(e) => (
            <>
              {lockedCouncilId ? (
                <div className="rounded-lg border border-border/60 bg-muted/20 px-3.5 py-3 text-sm">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Órgão</p>
                  <p className="mt-0.5 font-medium text-foreground">{lockedCouncilLabel}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Definido automaticamente pelo seu painel — não é necessário selecionar.
                  </p>
                  {e.councilId ? <p role="alert" className="mt-1 text-xs text-destructive">{e.councilId.join(" ")}</p> : null}
                </div>
              ) : (
                <SelectField
                  name="councilId"
                  label="Órgão"
                  required
                  options={councils}
                  defaultValue={defaultCouncilId ?? (councils.length === 1 ? councils[0]!.value : "")}
                  errors={e.councilId}
                />
              )}
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem]">
                <TextField
                  name="title"
                  label="Título"
                  required
                  defaultValue={extracted?.title ?? ""}
                  errors={e.title}
                />
                <CurrencyField
                  name="estimatedValue"
                  label="Valor estimado (opcional)"
                  hint="Já alimenta o processo e o cálculo de economia."
                  errors={e.estimatedValue}
                />
              </div>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/60 bg-muted/20 p-3.5 transition-colors hover:bg-muted/30">
                <input
                  type="checkbox"
                  name="createProcess"
                  defaultChecked
                  value="on"
                  className="mt-0.5 size-4 rounded border-input text-primary focus:ring-ring"
                />
                <div className="space-y-0.5 text-sm">
                  <span className="font-medium text-foreground">Gerar processo administrativo correspondente</span>
                  <p className="text-xs text-muted-foreground">
                    Abre automaticamente o processo para inserção dos 7 documentos obrigatórios (DFD, ETP, MR, TR, PP, PJ e ED).
                  </p>
                </div>
              </label>
              <fieldset className="space-y-3">
                <legend className="text-sm font-medium">Itens</legend>
                <p className="text-xs text-muted-foreground">
                  Vários itens da planilha/documento entram aqui de uma vez. Ao escolher um material já cadastrado, a unidade é preenchida automaticamente.
                </p>
                {materials.length > 0 ? (
                  <datalist id="request-catalog-materials">
                    {materials.map((material) => (
                      <option key={`${material.name}-${material.unit}`} value={material.name} />
                    ))}
                  </datalist>
                ) : null}
                {rows.map((row, index) => (
                  <div
                    key={row.id}
                    className="grid items-end gap-3 md:grid-cols-[minmax(0,1fr)_8rem_7rem_auto]"
                  >
                    <FormField
                      label="Item"
                      required
                      errors={e[`items.${index}.description`]}
                    >
                      {(p) => (
                        <Input
                          {...p}
                          name="itemName"
                          required
                          placeholder="Ex.: Papel A4"
                          list={materials.length > 0 ? "request-catalog-materials" : undefined}
                          value={row.description}
                          onChange={(event) => updateRow(row.id, { description: event.currentTarget.value })}
                        />
                      )}
                    </FormField>
                    <TextField
                      name="quantity"
                      label="Quantidade"
                      type="text"
                      inputMode="decimal"
                      placeholder="Ex.: 10"
                      required
                      value={row.quantity}
                      onChange={(event) => updateRow(row.id, { quantity: event.currentTarget.value })}
                      errors={e[`items.${index}.quantity`]}
                    />
                    <TextField
                      name="unit"
                      label="Unidade"
                      placeholder="un"
                      value={row.unit}
                      onChange={(event) => updateRow(row.id, { unit: event.currentTarget.value })}
                      errors={e[`items.${index}.unit`]}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={rows.length === 1}
                      aria-label={`Remover item ${index + 1}`}
                      title="Remover item"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => setRows((current) => (current.length > 1 ? current.filter((item) => item.id !== row.id) : current))}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
                {e.items ? <p role="alert" className="text-xs text-destructive">{e.items.join(" ")}</p> : null}
                <Button type="button" variant="outline" size="sm" onClick={() => setRows((current) => [...current, createRow()])}>
                  Adicionar item
                </Button>
              </fieldset>
            </>
          )}
        </ActionForm>
      </div>
    </div>
  );
}
