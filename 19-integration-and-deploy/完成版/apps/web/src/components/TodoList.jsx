import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { TodoItem } from './TodoItem.jsx'

export function TodoList({ onError }) {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  async function loadTodos() {
    setTodos(await api('/todos'))
  }

  useEffect(() => {
    loadTodos().catch((err) => onError(err.message))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    onError('')
    try {
      await api('/todos', { method: 'POST', body: JSON.stringify({ title }) })
      setTitle('')
      await loadTodos()
    } catch (err) {
      onError(err.message)
    }
  }

  return (
    <section>
      <h2>我的 todo</h2>
      <form onSubmit={handleSubmit}>
        <input required placeholder="要做什麼？" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">新增</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onUploaded={loadTodos} onError={onError} />
        ))}
      </ul>
    </section>
  )
}
