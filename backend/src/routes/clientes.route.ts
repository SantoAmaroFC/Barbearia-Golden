import { Router } from 'express'
import { clienteController } from '../controllers/cliente.controller.js'
import { ensureAuth } from '../middleware/authmiddleware.js'

export const clientesRouter = Router()

// Cadastro aberto (o cliente cria a própria conta pelo site)
clientesRouter.post('/', clienteController.create)

// Demais rotas protegidas com JWT de barbeiro
clientesRouter.get('/', ensureAuth, clienteController.getAll)
clientesRouter.get('/:id', ensureAuth, clienteController.getById)
clientesRouter.patch('/:id', ensureAuth, clienteController.update)
clientesRouter.delete('/:id', ensureAuth, clienteController.delete)
