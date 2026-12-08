import { Router } from 'express'
import { barbeiroController } from '../controllers/barbeiro.controller.js'
import { ensureAuth, ensureLogado } from '../middleware/authmiddleware.js'

export const barbeirosRouter = Router()

// Cadastro aberto (para poder criar o primeiro barbeiro)
barbeirosRouter.post('/', barbeiroController.create)

// Barbeiros disponíveis: qualquer usuário logado (cliente ou barbeiro) pode ver.
// Precisa vir ANTES de '/:id', senão o Express entende "disponiveis" como um id.
barbeirosRouter.get('/disponiveis', ensureLogado, barbeiroController.getDisponiveis)

// Demais rotas protegidas com JWT de barbeiro
barbeirosRouter.get('/', ensureAuth, barbeiroController.getAll)
barbeirosRouter.get('/:id', ensureAuth, barbeiroController.getById)
barbeirosRouter.patch('/:id', ensureAuth, barbeiroController.update)
barbeirosRouter.delete('/:id', ensureAuth, barbeiroController.delete)
