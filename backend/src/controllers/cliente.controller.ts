import { type Request, type Response } from 'express'
import { clienteService } from '../services/cliente.service.js'
import type { CreateCliente, UpdateCliente } from '../types/cliente.js'

class ClienteController {
    async create(req: Request<{}, unknown, CreateCliente>, res: Response) {
        try {
            const registro = await clienteService.create(req.body)
            return res.status(201).json(registro)
        } catch (error: any) {
            console.error(error)

            // 23505 = violação de UNIQUE no Postgres (e-mail já cadastrado)
            if (error?.code === '23505') {
                return res.status(409).json({ message: 'E-mail já cadastrado' })
            }

            return res.status(500).json({ message: 'Erro ao cadastrar registro' })
        }
    }

    async getAll(_req: Request, res: Response) {
        try {
            const registros = await clienteService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao listar registros' })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response) {
        try {
            const registro = await clienteService.getById(req.params.id)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao buscar registro' })
        }
    }

    async update(req: Request<{ id: string }, unknown, UpdateCliente>, res: Response) {
        try {
            const registro = await clienteService.update(req.params.id, req.body)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao atualizar registro' })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const registro = await clienteService.delete(req.params.id)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json({ message: 'Registro excluído com sucesso', registro })
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao excluir registro' })
        }
    }
}

export const clienteController = new ClienteController()
