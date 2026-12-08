import type { AccountType } from "../types/auth.types";

// Lê o ?tipo= da URL. Sem um valor válido, abre como cliente (o público da landing page)
export function parseAccountType(value: string | null): AccountType {
  return value === "barbeiro" ? "barbeiro" : "cliente";
}

// Página inicial de cada tipo de conta depois do login
export function homePath(tipo: AccountType): string {
  return tipo === "cliente" ? "/cliente" : "/";
}
