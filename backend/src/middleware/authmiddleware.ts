import { type NextFunction, type Request, type Response } from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'

export type TipoUsuario = 'barbeiro' | 'cliente'

export interface JwtPayLoad {
    id_func?: string // preenchido nos tokens de barbeiro
    id_cliente?: string // preenchido nos tokens de cliente
    nome: string
    email: string
    // Tokens antigos (de antes do login de cliente) não têm "tipo": eram sempre de barbeiro
    tipo?: TipoUsuario
}

export interface AuthReq extends Request {
    user?: JwtPayLoad
}

// Confere o token e só deixa passar os tipos de usuário permitidos na rota
const validarToken = (permitidos: TipoUsuario[]) => (
    request: AuthReq,
    response: Response,
    next: NextFunction
) => {
    const authHeader = request.headers.authorization

    if (!authHeader) {
        return response
            .status(401)
            .json({ message: 'Token não encontrado' })
    }

    const [, token] = authHeader.split(' ')

    if (!token) {
        return response.status(401).json({ message: 'Formato de token inválido' })
    }

    // Usa JWT_KEY para ficar igual ao .env e à user-api
    const JWT_KEY = process.env.JWT_KEY

    if (!JWT_KEY) {
        return response.status(500).json({ message: 'Chave não encontrada (JWT_KEY)' })
    }

    try {
        const decoded = jwt.verify(token, JWT_KEY) as JwtPayLoad
        const tipo: TipoUsuario = decoded.tipo ?? 'barbeiro'

        if (!permitidos.includes(tipo)) {
            return response
                .status(403)
                .json({ message: 'Este tipo de usuário não tem acesso a esta rota' })
        }

        request.user = decoded
        return next()
    } catch (error) {
        return response.status(401).json({ message: 'Token inválido ou expirado' })
    }
}

// Rotas internas da barbearia: só barbeiros (cliente logado recebe 403)
export const ensureAuth = validarToken(['barbeiro'])

// Rotas que qualquer usuário logado pode acessar (barbeiro ou cliente)
export const ensureLogado = validarToken(['barbeiro', 'cliente'])
