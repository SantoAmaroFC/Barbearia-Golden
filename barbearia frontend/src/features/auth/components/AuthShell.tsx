import type { ReactNode } from "react";
import { GiRazor } from "react-icons/gi";

import { LANDING_URL } from "../../../lib/config";
import type { AccountType } from "../types/auth.types";
import AccountTypeTabs from "./AccountTypeTabs";

interface AuthShellProps {
  title: string;
  subtitle: string;
  tipo: AccountType;
  onTipoChange: (tipo: AccountType) => void;
  children: ReactNode;
}

// Moldura comum do login e do cadastro: logo, título, seletor e conteúdo
export default function AuthShell({
  title,
  subtitle,
  tipo,
  onTipoChange,
  children,
}: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10">
      <a href={LANDING_URL} className="flex items-center gap-2">
        <GiRazor size={28} color="#c9a45c" />
        <span className="font-display text-lg font-extrabold tracking-[0.12em] text-cream">
          BARBEARIA <span className="text-gold">GOLDEN</span>
        </span>
      </a>

      <div className="mt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold text-cream">{title}</h2>
        <p className="mb-8 text-muted">{subtitle}</p>
      </div>

      <AccountTypeTabs value={tipo} onChange={onTipoChange} />

      <div className="mt-8 flex w-full max-w-sm flex-col">{children}</div>
    </div>
  );
}
