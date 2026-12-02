import { barbeiroRepository } from '../repositories/barbeiro.repository.js'
import type { Login } from '../types/auth.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import 'dotenv/config'

class AuthService {
    async login(dados: Login) {
        const barbeiro = await barbeiroRepository.getByEmail(dados.email)

        if (!barbeiro) {
            throw new Error('E-mail ou senha inválido')
        }

        const senhaValida = await bcrypt.compare(dados.senha, barbeiro.senha)

        if (!senhaValida) {
            throw new Error('E-mail ou senha inválido')
        }

        const JWT_KEY = process.env.JWT_KEY

        if (!JWT_KEY) {
            throw new Error('Auth mal configurado (JWT_KEY)')
        }

        const token = jwt.sign(
            {
                id_func: barbeiro.id,
                nome: barbeiro.nome,
                email: barbeiro.email,
            },
            JWT_KEY,
            { expiresIn: '8h' }
        )

        return {
            nome: barbeiro.nome,
            email: barbeiro.email,
            token,
        }
    }
}

export const authService = new AuthService()
