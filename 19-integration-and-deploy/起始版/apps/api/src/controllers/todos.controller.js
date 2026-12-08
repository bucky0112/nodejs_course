// controller：只碰 HTTP。req.userId 是 requireAuth 放進來的。
import * as todosService from '../services/todos.service.js'

export async function list(req, res) {
  res.json(await todosService.listTodos(req.userId))
}

export async function create(req, res) {
  res.status(201).json(await todosService.createTodo(req.userId, req.body))
}
