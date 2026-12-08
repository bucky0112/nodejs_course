import { Router } from 'express'
import { imagesRouter } from './images.routes.js'

export const routes = Router()

routes.use('/images', imagesRouter)
