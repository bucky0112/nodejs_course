// todo 的資料與存取函式，資料放在記憶體：伺服器重新啟動就回到這三筆。
// 對照第 5 堂：這裡就是當時寫在 app.js 裡的 todos 陣列與 nextId。
//
// 為什麼掛在 globalThis：Next.js 會把每個頁面和 API 分開打包，
// 一般的模組變數可能各有一份，在 /api/todos 新增的資料，/todos 頁面看不到。
// globalThis 整個伺服器程序只有一個，大家看到的是同一份資料。
const store = (globalThis.todoStore ??= {
  todos: [
    { id: 1, title: '寫一個 Route Handler', completed: false },
    { id: 2, title: '學會檔案路由', completed: true },
    { id: 3, title: '分清楚 Server 與 Client Component', completed: false },
  ],
  nextId: 4,
})

export async function getTodos() {
  return store.todos
}

export async function getTodo(id) {
  return store.todos.find((todo) => todo.id === id) ?? null
}

export async function createTodo(title) {
  const todo = { id: store.nextId++, title, completed: false }
  store.todos.push(todo)
  return todo
}

// changes 只放要改的欄位，例如 { completed: true }
export async function updateTodo(id, changes) {
  const todo = await getTodo(id)
  if (!todo) return null
  Object.assign(todo, changes)
  return todo
}

// 刪掉了回傳 true，本來就沒有這筆回傳 false
export async function deleteTodo(id) {
  const index = store.todos.findIndex((todo) => todo.id === id)
  if (index === -1) return false
  store.todos.splice(index, 1)
  return true
}
