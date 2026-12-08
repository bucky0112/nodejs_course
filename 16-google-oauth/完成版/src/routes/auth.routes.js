import { Router } from 'express'
import * as authController from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const authRouter = Router()

authRouter.get('/me', requireAuth, authController.me)
authRouter.post('/logout', authController.logout)

authRouter.get('/google', authController.googleStart)
authRouter.get('/google/callback', authController.googleCallback)
