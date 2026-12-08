// GET /barbeiros/disponiveis (só o que o cliente pode ver)
export interface BarbeiroDisponivel {
  id: string;
  nome: string;
  especialidade: string | null;
}

// GET /servicos (tipos de corte e serviços)
export interface Servico {
  id: string;
  nome: string;
  descricao: string | null;
  preco: string; // o Postgres devolve "numeric" como texto, ex.: "40.00"
  duracao_minutos: number;
  ativo: boolean;
}

// GET /planos (plano de assinatura)
export interface Plano {
  id: string;
  nome: string;
  descricao: string | null;
  preco: string;
  duracao_dias: number;
  beneficios: string | null; // um benefício por linha
  ativo: boolean;
}
