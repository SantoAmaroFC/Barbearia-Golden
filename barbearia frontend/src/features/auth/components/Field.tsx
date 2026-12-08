import type { InputHTMLAttributes } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  optional?: boolean;
}

// Campo de formulário: rótulo + input com o estilo da barbearia
export default function Field({ label, optional, ...inputProps }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-cream">
        {label}
        {optional && <span className="text-muted"> (opcional)</span>}
      </span>
      <input
        {...inputProps}
        className="w-full border-b border-border-soft bg-transparent pb-3 text-sm font-medium text-cream"
      />
    </label>
  );
}
