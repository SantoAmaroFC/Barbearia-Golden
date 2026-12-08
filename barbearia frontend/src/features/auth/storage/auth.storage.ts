import type { AccountType, Session } from "../types/auth.types";

const SESSION_KEY = "barbearia-golden.session";

export function readSession(): Session | null {
  const saved = localStorage.getItem(SESSION_KEY);

  if (!saved) {
    return null;
  }

  try {
    const session = JSON.parse(saved) as Omit<Session, "tipo"> & {
      tipo?: AccountType;
    };

    // Sessões antigas (só existia barbeiro) não tinham o campo "tipo"
    return { ...session, tipo: session.tipo ?? "barbeiro" };
  } catch {
    clearSession();
    return null;
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
