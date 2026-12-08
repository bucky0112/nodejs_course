import { Router } from 'express'
import * as authController from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const authRouter = Router()

authRouter.get('/me', requireAuth, authController.me)
authRouter.post('/logout', authController.logout)

// 這個單元會在這裡加上 /google 與 /google/callback
