import { getTodos } from '@/lib/todos'
import TodoFilter from '@/components/TodoFilter'

export default async function TodosPage() {
  const todos = await getTodos()

  return (
    <>
      <h1>待辦清單</h1>
      <TodoFilter todos={todos} />
    </>
  )
}
