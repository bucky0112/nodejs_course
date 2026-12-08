// 整個 app 共用一個 PrismaClient。
// Prisma 7 透過「driver adapter」連資料庫，PostgreSQL 用 @prisma/adapter-pg。
import { env } from '../config/env.js'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'

const adapter = new PrismaPg({ connectionString: env.databaseUrl })

export const prisma = new PrismaClient({ adapter })
