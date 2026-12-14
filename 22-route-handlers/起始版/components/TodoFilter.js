'use client'
// 第一行的 'use client' 讓這個檔案變成 Client Component：
// 程式碼會送到瀏覽器執行，所以可以用 useState 和 onClick

import { useState } from 'react'
import Link from 'next/link'

const FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '未完成' },
  { key: 'done', label: '已完成' },
]

export default function TodoFilter({ todos }) {
  const [filter, setFilter] = useState('all')

  const shown = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'done') return todo.completed
    return true
  })

  return (
    <>
      <p>
        {FILTERS.map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)} disabled={filter === key}>
            {label}
          </button>
        ))}
      </p>
      <ul>
        {shown.map((todo) => (
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`} className={todo.completed ? 'done' : undefined}>
              {todo.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
