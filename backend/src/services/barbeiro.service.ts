import { barbeiroRepository } from '../repositories/barbeiro.repository.js'
import type { CreateBarbeiro, UpdateBarbeiro } from '../types/barbeiro.js'
import bcrypt from 'bcrypt'
import 'dotenv/config'

class BarbeiroService {
    async create(dados: CreateBarbeiro) {
        const BCRYPT_SALT = Number(process.env.BCRYPT_SALT)

        if (!BCRYPT_SALT) {
            throw new Error('Falta configuração de salt (BCRYPT_SALT)')
        }

        const senhaCriptografada = await bcrypt.hash(dados.senha, BCRYPT_SALT)

        const barbeiroCriptografado: CreateBarbeiro = {
            ...dados,
            senha: senhaCriptografada,
        }

        return barbeiroRepository.create(barbeiroCriptografado)
    }

    async getAll() {
        return barbeiroRepository.getAll()
    }

    async getDisponiveis() {
        return barbeiroRepository.getDisponiveis()
    }

    async getById(id: string) {
        return barbeiroRepository.getById(id)
    }

    async update(id: string, dados: UpdateBarbeiro) {
        // Se estiver atualizando a senha, criptografa novamente
        if (dados.senha) {
            const BCRYPT_SALT = Number(process.env.BCRYPT_SALT)

            if (!BCRYPT_SALT) {
                throw new Error('Falta configuração de salt (BCRYPT_SALT)')
            }

            dados.senha = await bcrypt.hash(dados.senha, BCRYPT_SALT)
        }

        return barbeiroRepository.update(id, dados)
    }

    async delete(id: string) {
        return barbeiroRepository.delete(id)
    }
}

export const barbeiroService = new BarbeiroService()
