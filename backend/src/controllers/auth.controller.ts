import { type Request, type Response } from 'express'
import type { Login } from '../types/auth.js'
import { authService } from '../services/auth.service.js'

class AuthController {
    async login(req: Request, res: Response) {
        const dados: Login = req.body

        try {
            const userAutorizado = await authService.login(dados)
            return res.status(200).json(userAutorizado)
        } catch (error: any) {
            console.error(error)

            if (error.message === 'E-mail ou senha inválido') {
                return res.status(401).json({ message: error.message })
            }

            return res.status(500).json({ message: 'Erro interno' })
        }
    }

    async loginCliente(req: Request, res: Response) {
        const dados: Login = req.body

        try {
            const userAutorizado = await authService.loginCliente(dados)
            return res.status(200).json(userAutorizado)
        } catch (error: any) {
            console.error(error)

            if (error.message === 'E-mail ou senha inválido') {
                return res.status(401).json({ message: error.message })
            }

            return res.status(500).json({ message: 'Erro interno' })
        }
    }
}

export const authController = new AuthController()
