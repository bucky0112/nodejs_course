import { Router } from 'express'
import { authRouter } from './auth.routes.js'
import { todosRouter } from './todos.routes.js'
import { notesRouter } from './notes.routes.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const routes = Router()
routes.use('/auth', authRouter)
// /todos 底下所有路由都要先登入
routes.use('/todos', requireAuth, todosRouter)
routes.use('/notes', notesRouter)
