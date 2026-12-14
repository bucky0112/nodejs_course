// 整個 app 共用一個 PrismaClient。
// Prisma 7 透過「driver adapter」連資料庫，PostgreSQL 用 @prisma/adapter-pg。
//
// 為什麼存在 globalThis：開發模式下每次存檔，Next.js 都會重新載入這個檔案，
// 每次都 new PrismaClient() 的話，舊的連線沒關、新的又開，很快就把資料庫的連線數用完。
// 存在 globalThis 上，重新載入時拿回同一個。
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@/generated/prisma/client'

function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
  return new PrismaClient({ adapter })
}

export const prisma = globalThis.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}
