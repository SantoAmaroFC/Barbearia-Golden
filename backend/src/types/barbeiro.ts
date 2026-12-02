export interface Barbeiro {
    id: string
    nome: string
    email: string
    senha: string
    telefone?: string | null
    especialidade?: string | null
    ativo?: boolean
    criado_em?: Date | string
}

export interface CreateBarbeiro {
    nome: string
    email: string
    senha: string
    telefone?: string | null
    especialidade?: string | null
    ativo?: boolean
}

export interface UpdateBarbeiro {
    nome?: string
    email?: string
    senha?: string
    telefone?: string | null
    especialidade?: string | null
    ativo?: boolean
}

// alias usado em alguns arquivos legados
export type CriarBarbeiro = CreateBarbeiro
