import { api } from "../../../lib/api";
import type {
  AccountType,
  LoginCredentials,
  RegisterBarberData,
  RegisterClientData,
  Session,
} from "../types/auth.types";

// Barbeiro e cliente têm rotas de login separadas no backend
export async function login(
  tipo: AccountType,
  credentials: LoginCredentials
): Promise<Session> {
  const path = tipo === "cliente" ? "/auth/cliente/login" : "/auth/login";
  const response = await api.post<Session>(path, credentials);

  return { ...response.data, tipo };
}

// POST /barbeiros é aberto no backend (cria o barbeiro e criptografa a senha)
export async function registerBarber(data: RegisterBarberData): Promise<void> {
  await api.post("/barbeiros", data);
}

// POST /clientes também é aberto (cria o cliente e criptografa a senha)
export async function registerClient(data: RegisterClientData): Promise<void> {
  await api.post("/clientes", data);
}
