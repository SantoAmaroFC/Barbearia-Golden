export interface Barbeiro {
  id: string;
  nome: string;
  email: string;
  telefone?: string | null;
  especialidade?: string | null;
  ativo: boolean;
}
