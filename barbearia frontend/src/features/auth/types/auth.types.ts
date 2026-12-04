export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface RegisterData {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  especialidade?: string;
}

// Resposta do POST /auth/login do backend
export interface Session {
  nome: string;
  email: string;
  token: string;
}
