// todo 的假資料與讀取函式，資料放在記憶體。
// 頁面只透過這裡的函式拿資料，第 23 單元換成資料庫時，頁面幾乎不用改。
const todos = [
  { id: 1, title: '學會檔案路由', completed: true },
  { id: 2, title: '分清楚 Server 與 Client Component', completed: false },
  { id: 3, title: '做一個篩選按鈕', completed: false },
  { id: 4, title: '看懂伺服器的 log', completed: true },
]

// 寫成 async：之後換成查資料庫，呼叫端的寫法不用改
export async function getTodos() {
  return todos
}

export async function getTodo(id) {
  return todos.find((todo) => todo.id === id) ?? null
}
