import { Router } from 'express'
import { barbeiroController } from '../controllers/barbeiro.controller.js'
import { ensureAuth } from '../middleware/authmiddleware.js'

export const barbeirosRouter = Router()

// Cadastro aberto (para poder criar o primeiro barbeiro)
barbeirosRouter.post('/', barbeiroController.create)

// Demais rotas protegidas com JWT
barbeirosRouter.get('/', ensureAuth, barbeiroController.getAll)
barbeirosRouter.get('/:id', ensureAuth, barbeiroController.getById)
barbeirosRouter.patch('/:id', ensureAuth, barbeiroController.update)
barbeirosRouter.delete('/:id', ensureAuth, barbeiroController.delete)
