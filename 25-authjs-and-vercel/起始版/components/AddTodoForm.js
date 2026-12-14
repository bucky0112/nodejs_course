'use client'
// useActionState 是 React 的 hook，所以這個表單要放在 Client Component

import { useActionState } from 'react'
import { createTodo } from '@/app/todos/actions'

const initialState = { error: null, title: '' }

export default function AddTodoForm() {
  // state：createTodo 上一次回傳的值；formAction：交給 <form action> 的函式；pending：送出中
  const [state, formAction, pending] = useActionState(createTodo, initialState)

  return (
    <form action={formAction}>
      {/* 送出後 React 會把表單清空；有錯誤時用 defaultValue 把剛剛輸入的字放回去 */}
      <input name="title" defaultValue={state.title} placeholder="要做什麼？" />
      <button type="submit" disabled={pending}>
        {pending ? '新增中…' : '新增'}
      </button>
      {state.error && <p className="error">{state.error}</p>}
    </form>
  )
}
