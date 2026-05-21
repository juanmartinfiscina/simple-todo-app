let TODO = [
  { id: 1, text: 'Aprender Express', done: false },
  { id: 2, text: 'Hacer una todo app', done: true },
]
let nextId = 3

function getAll() {
  return TODO
}

function create(text) {
  const todo = { id: nextId++, text, done: false }
  TODO.push(todo)
  return todo
}

function update(id, data) {
  const todo = TODO.find(t => t.id === id)
  if (!todo) return null
  if (data.text !== undefined) todo.text = data.text.trim()
  if (data.done !== undefined) todo.done = data.done
  return todo
}

function remove(id) {
  const index = TODO.findIndex(t => t.id === id)
  if (index === -1) return false
  TODO.splice(index, 1)
  return true
}

module.exports = { getAll, create, update, remove }
