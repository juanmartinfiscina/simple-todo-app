const todoService = require('../services/todos.service')

function list(req, res) {
  res.json(todoService.getAll())
}

function create(req, res) {
  const { text } = req.body
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'El texto es obligatorio' })
  }
  const todo = todoService.create(text.trim())
  res.status(201).json(todo)
}

function update(req, res) {
  const id = Number(req.params.id)
  const todo = todoService.update(id, req.body)
  if (!todo) return res.status(404).json({ error: 'Tarea no encontrada' })
  res.json(todo)
}

function remove(req, res) {
  const id = Number(req.params.id)
  const ok = todoService.remove(id)
  if (!ok) return res.status(404).json({ error: 'Tarea no encontrada' })
  res.json({ message: 'Tarea eliminada' })
}

module.exports = { list, create, update, remove }
