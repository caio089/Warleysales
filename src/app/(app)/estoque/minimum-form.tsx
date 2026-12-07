"use client";

import { setMinimumFormAction } from "@/modules/inventory/actions";
import { ActionForm } from "@/shared/ui/forms/action-form";
import { SelectField, TextField } from "@/shared/ui/forms/fields";

type Option = { value: string; label: string };

/** Define o mínimo por conselho/material. Sem isso, o nível "crítico" nunca dispara. */
export function MinimumForm({ councils, materials }: { councils: Option[]; materials: Option[] }) {
  const defaultCouncilId = councils.length === 1 ? councils[0]!.value : "";
  const defaultMaterialId = materials.length === 1 ? materials[0]!.value : "";
  return (
    <ActionForm action={setMinimumFormAction} submitLabel="Definir mínimo" resetOnSuccess={false}>
      {(e) => (
        <div className="space-y-3">
          <SelectField name="councilId" label="Órgão" required options={councils} defaultValue={defaultCouncilId} errors={e.councilId} />
          <SelectField name="materialId" label="Material" required options={materials} defaultValue={defaultMaterialId} errors={e.materialId} />
          <TextField name="minimum" label="Quantidade mínima" type="text" inputMode="decimal" placeholder="Ex.: 5" required errors={e.minimum} />
        </div>
      )}
    </ActionForm>
  );
}
