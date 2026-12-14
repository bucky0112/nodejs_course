import { getTodos } from '@/lib/todos'
import TodoFilter from '@/components/TodoFilter'

// Server Component（app/ 底下的元件預設都是）：只在伺服器執行，
// 可以直接 await 拿資料，程式碼不會送到瀏覽器
export default async function TodosPage() {
  const todos = await getTodos()

  // 印在執行 npm run dev 的終端機
  console.log(`[TodosPage] 在伺服器讀到 ${todos.length} 筆 todo`)

  return (
    <>
      <h1>待辦清單</h1>
      {/* 傳給 Client Component 的 props 要能轉成 JSON：陣列、物件、字串、數字可以，函式不行 */}
      <TodoFilter todos={todos} />
    </>
  )
}
