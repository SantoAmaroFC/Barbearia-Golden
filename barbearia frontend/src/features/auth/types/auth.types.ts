// Tipo de conta: define qual login/cadastro é usado e qual área a pessoa acessa
export type AccountType = "cliente" | "barbeiro";

export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface RegisterBarberData {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  especialidade?: string;
}

export interface RegisterClientData {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
}

// Resposta do POST /auth/login (barbeiro) e /auth/cliente/login (cliente) do backend
export interface Session {
  nome: string;
  email: string;
  token: string;
  tipo: AccountType;
}
