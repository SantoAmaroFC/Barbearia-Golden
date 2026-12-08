import { db } from '../database/knex.js'
import type { Barbeiro, CreateBarbeiro, UpdateBarbeiro } from '../types/barbeiro.js'

class BarbeiroRepository {
    async create(dados: CreateBarbeiro) {
        const [registro] = await db('barbeiros').insert(dados).returning('*')
        return registro
    }

    async getAll() {
        return db('barbeiros').select('*').orderBy('id', 'asc')
    }

    // Só barbeiros ativos e só o que o cliente precisa ver (sem e-mail, telefone ou senha)
    async getDisponiveis() {
        return db('barbeiros')
            .where({ ativo: true })
            .select('id', 'nome', 'especialidade')
            .orderBy('nome', 'asc')
    }

    async getById(id: string) {
        const [registro] = await db('barbeiros').where({ id }).select('*')
        return registro
    }

    async getByEmail(email: string): Promise<Barbeiro | undefined> {
        const [registro] = await db('barbeiros').where({ email }).select('*')
        return registro
    }

    async update(id: string, dados: UpdateBarbeiro) {
        const [registro] = await db('barbeiros').where({ id }).update(dados).returning('*')
        return registro
    }

    async delete(id: string) {
        const [registro] = await db('barbeiros').where({ id }).del().returning('*')
        return registro
    }
}

export const barbeiroRepository = new BarbeiroRepository()
