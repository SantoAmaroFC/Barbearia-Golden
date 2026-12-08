import type { AccountType } from "../types/auth.types";

const OPTIONS: { value: AccountType; label: string }[] = [
  { value: "cliente", label: "Sou cliente" },
  { value: "barbeiro", label: "Sou barbeiro" },
];

interface AccountTypeTabsProps {
  value: AccountType;
  onChange: (tipo: AccountType) => void;
}

// Seletor Cliente / Barbeiro (aparece no login e no cadastro)
export default function AccountTypeTabs({
  value,
  onChange,
}: AccountTypeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Tipo de conta"
      className="flex rounded-full border border-border-soft p-1"
    >
      {OPTIONS.map((option) => {
        const active = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
              active
                ? "bg-gold text-[#171510]"
                : "text-muted hover:text-cream"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
