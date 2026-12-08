import { type Request, type Response } from 'express'
import { barbeiroService } from '../services/barbeiro.service.js'
import type { CreateBarbeiro, UpdateBarbeiro } from '../types/barbeiro.js'

class BarbeiroController {
    async create(req: Request<{}, unknown, CreateBarbeiro>, res: Response) {
        try {
            const registro = await barbeiroService.create(req.body)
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
            const registros = await barbeiroService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao listar registros' })
        }
    }

    // Só barbeiros ativos, com os dados que o cliente pode ver (id, nome, especialidade)
    async getDisponiveis(_req: Request, res: Response) {
        try {
            const registros = await barbeiroService.getDisponiveis()
            return res.status(200).json(registros)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao listar barbeiros disponíveis' })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response) {
        try {
            const registro = await barbeiroService.getById(req.params.id)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao buscar registro' })
        }
    }

    async update(req: Request<{ id: string }, unknown, UpdateBarbeiro>, res: Response) {
        try {
            const registro = await barbeiroService.update(req.params.id, req.body)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao atualizar registro' })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const registro = await barbeiroService.delete(req.params.id)
            if (!registro) return res.status(404).json({ message: 'Registro não encontrado' })
            return res.status(200).json({ message: 'Registro excluído com sucesso', registro })
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Erro ao excluir registro' })
        }
    }
}

export const barbeiroController = new BarbeiroController()
