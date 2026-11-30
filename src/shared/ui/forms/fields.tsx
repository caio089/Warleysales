"use client";

import type { ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { CurrencyInput } from "./currency-input";
import { FormField, SelectControl, TextareaControl } from "@/shared/ui/form-field";

interface BaseFieldProps {
  name: string;
  label: string;
  errors?: string[];
  hint?: string;
  required?: boolean;
}

export function CurrencyField({ name, label, errors, hint, required, defaultValue }: BaseFieldProps & {
  defaultValue?: number | string | null;
}) {
  return (
    <FormField label={label} errors={errors} hint={hint} required={required}>
      {(props) => <CurrencyInput {...props} name={name} required={required} defaultValue={defaultValue} />}
    </FormField>
  );
}

export function TextField({
  name,
  label,
  errors,
  hint,
  required,
  type = "text",
  defaultValue,
  value,
  onChange,
  placeholder,
  step,
  min,
  inputMode,
}: BaseFieldProps & {
  type?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  step?: string;
  min?: string;
  inputMode?: "decimal" | "numeric" | "text" | "tel" | "email";
}) {
  return (
    <FormField label={label} errors={errors} hint={hint} required={required}>
      {(p) => (
        <Input
          {...p}
          name={name}
          type={type}
          required={required}
          {...(value !== undefined ? { value, onChange } : { defaultValue, onChange })}
          placeholder={placeholder}
          step={step}
          min={min}
          inputMode={inputMode}
        />
      )}
    </FormField>
  );
}

export function SelectField({
  name,
  label,
  errors,
  hint,
  required,
  options,
  placeholder = "Selecione…",
  defaultValue = "",
  optional = false,
  onChange,
}: BaseFieldProps & { options: { value: string; label: string }[]; placeholder?: string; defaultValue?: string; optional?: boolean; onChange?: (value: string) => void }) {
  return (
    <FormField label={label} errors={errors} hint={hint} required={required}>
      {(p) => (
        <SelectControl {...p} name={name} required={required} defaultValue={defaultValue} onChange={(event) => onChange?.(event.target.value)}>
          <option value="" disabled={!optional}>{placeholder}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </SelectControl>
      )}
    </FormField>
  );
}

export function TextAreaField({ name, label, errors, hint, required, defaultValue, placeholder }: BaseFieldProps & { defaultValue?: string; placeholder?: string }) {
  return (
    <FormField label={label} errors={errors} hint={hint} required={required}>
      {(p) => <TextareaControl {...p} name={name} required={required} defaultValue={defaultValue} placeholder={placeholder} />}
    </FormField>
  );
}
