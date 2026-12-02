import { type NextFunction, type Request, type Response } from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'

export interface JwtPayLoad {
    id_func: string
    nome: string
    email: string
}

export interface AuthReq extends Request {
    user?: JwtPayLoad
}

export const ensureAuth = (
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
        request.user = decoded
        return next()
    } catch (error) {
        return response.status(401).json({ message: 'Token inválido ou expirado' })
    }
}
