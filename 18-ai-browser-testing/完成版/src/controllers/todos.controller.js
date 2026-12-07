// controller：只碰 HTTP。從 req 拿參數、呼叫 service、決定狀態碼、回 res。
// 這裡不寫 try/catch：Express 5 會自動把 async 函式拋出的錯誤轉給 errorHandler。
// req.userId 是 requireAuth 放進來的，每個操作都帶著它，service 才知道是誰的 todo。
import * as todosService from '../services/todos.service.js'

export async function list(req, res) {
  res.json(await todosService.listTodos(req.userId, { completed: req.query.completed }))
}

export async function get(req, res) {
  res.json(await todosService.getTodo(req.userId, Number(req.params.id)))
}

export async function create(req, res) {
  res.status(201).json(await todosService.createTodo(req.userId, req.body))
}

export async function update(req, res) {
  res.json(await todosService.updateTodo(req.userId, Number(req.params.id), req.body))
}

export async function remove(req, res) {
  await todosService.deleteTodo(req.userId, Number(req.params.id))
  res.status(204).send()
}

export async function uploadImage(req, res) {
  // req.file 是 multer 放進來的；沒附檔案時是 undefined，交給 service 判斷
  res.json(await todosService.setTodoImage(req.userId, Number(req.params.id), req.file))
}
