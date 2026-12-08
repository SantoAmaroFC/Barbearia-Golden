import { isAxiosError } from "axios";

const OFFLINE_MESSAGE =
  "Não foi possível conectar ao servidor. Verifique se o backend está rodando.";

export function loginErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return OFFLINE_MESSAGE;
    if (error.response.status === 401) return "E-mail ou senha inválidos.";
  }

  return "Não foi possível entrar. Tente novamente.";
}

export function registerErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return OFFLINE_MESSAGE;
    if (error.response.status === 409) return "Este e-mail já está cadastrado.";
  }

  return "Não foi possível cadastrar. Tente novamente.";
}
