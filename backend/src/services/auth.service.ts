import { barbeiroRepository } from '../repositories/barbeiro.repository.js'
import { clienteRepository } from '../repositories/cliente.repository.js'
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
                tipo: 'barbeiro',
            },
            JWT_KEY,
            { expiresIn: '8h' }
        )

        return {
            nome: barbeiro.nome,
            email: barbeiro.email,
            token,
            tipo: 'barbeiro',
        }
    }

    // Mesma ideia do login do barbeiro, só que procurando na tabela de clientes
    async loginCliente(dados: Login) {
        if (typeof dados?.email !== 'string' || typeof dados?.senha !== 'string') {
            throw new Error('E-mail ou senha inválido')
        }

        const cliente = await clienteRepository.getByEmail(dados.email.trim().toLowerCase())

        // Cliente cadastrado sem senha (antes do login existir) não consegue entrar
        if (!cliente || !cliente.senha) {
            throw new Error('E-mail ou senha inválido')
        }

        const senhaValida = await bcrypt.compare(dados.senha, cliente.senha)

        if (!senhaValida) {
            throw new Error('E-mail ou senha inválido')
        }

        const JWT_KEY = process.env.JWT_KEY

        if (!JWT_KEY) {
            throw new Error('Auth mal configurado (JWT_KEY)')
        }

        const token = jwt.sign(
            {
                id_cliente: cliente.id,
                nome: cliente.nome,
                email: cliente.email,
                tipo: 'cliente',
            },
            JWT_KEY,
            { expiresIn: '8h' }
        )

        return {
            nome: cliente.nome,
            email: cliente.email,
            token,
            tipo: 'cliente',
        }
    }
}

export const authService = new AuthService()
