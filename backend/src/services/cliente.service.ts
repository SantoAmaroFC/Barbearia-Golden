import { clienteRepository } from '../repositories/cliente.repository.js'
import type { CreateCliente, UpdateCliente } from '../types/cliente.js'
import bcrypt from 'bcrypt'
import 'dotenv/config'

// Criptografa a senha do mesmo jeito que já é feito para os barbeiros
async function criptografarSenha(senha: string) {
    const BCRYPT_SALT = Number(process.env.BCRYPT_SALT)

    if (!BCRYPT_SALT) {
        throw new Error('Falta configuração de salt (BCRYPT_SALT)')
    }

    return bcrypt.hash(senha, BCRYPT_SALT)
}

class ClienteService {
    async create(dados: CreateCliente) {
        const { senha, ...resto } = dados
        const cliente: CreateCliente = { ...resto }

        // E-mail sempre em minúsculo, para o login não depender de maiúsculas
        if (resto.email) {
            cliente.email = resto.email.trim().toLowerCase()
        }

        if (senha) {
            cliente.senha = await criptografarSenha(senha)
        }

        return clienteRepository.create(cliente)
    }

    async getAll() {
        return clienteRepository.getAll()
    }

    async getById(id: string) {
        return clienteRepository.getById(id)
    }

    async update(id: string, dados: UpdateCliente) {
        const { senha, ...resto } = dados
        const novosDados: UpdateCliente = { ...resto }

        if (resto.email) {
            novosDados.email = resto.email.trim().toLowerCase()
        }

        // Se estiver atualizando a senha, criptografa novamente
        if (senha) {
            novosDados.senha = await criptografarSenha(senha)
        }

        return clienteRepository.update(id, novosDados)
    }

    async delete(id: string) {
        return clienteRepository.delete(id)
    }
}

export const clienteService = new ClienteService()
