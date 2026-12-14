// 種子資料：npm run db:seed 會清空 todos 表，再放進這幾筆（編號是 1、2、3）
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
})

const todos = [
  { title: '從資料庫讀出來的第一筆', completed: true },
  { title: '頁面直接查資料庫', completed: false },
  { title: '不用另外寫 API', completed: false },
]

// 清空 todos 表，並讓 id 從 1 重新開始（deleteMany 不會重設 id，重跑之後 /todos/1 就不見了）
await prisma.$executeRaw`TRUNCATE TABLE todos RESTART IDENTITY`
// 一筆一筆建立，每一筆的 createdAt 才會不同（createMany 一次寫入，時間會一模一樣）
for (const todo of todos) {
  await prisma.todo.create({ data: todo })
}
console.log(`種子資料完成，共 ${await prisma.todo.count()} 筆`)
await prisma.$disconnect()
