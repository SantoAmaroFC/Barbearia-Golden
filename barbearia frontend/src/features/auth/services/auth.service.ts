import { api } from "../../../lib/api";
import type {
  LoginCredentials,
  RegisterData,
  Session,
} from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  const response = await api.post<Session>("/auth/login", credentials);

  return response.data;
}

// POST /barbeiros é aberto no backend (cria o barbeiro e criptografa a senha)
export async function registerBarber(data: RegisterData): Promise<void> {
  await api.post("/barbeiros", data);
}
