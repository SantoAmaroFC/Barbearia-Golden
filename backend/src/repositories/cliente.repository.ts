import { db } from '../database/knex.js'
import type { Cliente, CreateCliente, UpdateCliente } from '../types/cliente.js'

// Colunas que a API pode devolver. A "senha" (hash) nunca sai daqui.
const COLUNAS_PUBLICAS = ['id', 'nome', 'email', 'telefone', 'data_nascimento', 'criado_em']

class ClienteRepository {
    async create(dados: CreateCliente) {
        const [registro] = await db('clientes').insert(dados).returning(COLUNAS_PUBLICAS)
        return registro
    }

    async getAll() {
        return db('clientes').select(COLUNAS_PUBLICAS).orderBy('id', 'asc')
    }

    async getById(id: string) {
        const [registro] = await db('clientes').where({ id }).select(COLUNAS_PUBLICAS)
        return registro
    }

    // Usado só no login: aqui a senha (hash) vem junto para ser conferida
    async getByEmail(email: string): Promise<Cliente | undefined> {
        const [registro] = await db('clientes').where({ email }).select('*')
        return registro
    }

    async update(id: string, dados: UpdateCliente) {
        const [registro] = await db('clientes').where({ id }).update(dados).returning(COLUNAS_PUBLICAS)
        return registro
    }

    async delete(id: string) {
        const [registro] = await db('clientes').where({ id }).del().returning(COLUNAS_PUBLICAS)
        return registro
    }
}

export const clienteRepository = new ClienteRepository()
