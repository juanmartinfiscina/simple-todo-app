const API = '/api/todos'

const body = document.body
const form = document.getElementById('todoForm')
const input = document.getElementById('todoInput')
const searchInput = document.getElementById('searchInput')
const list = document.getElementById('todoList')
const template = document.getElementById('todoTemplate')
const themeToggle = document.getElementById('themeToggle')

let allTodos = []
let searchQuery = ''

/* ========== THEME ========== */
function getPreferredTheme() {
  const stored = localStorage.getItem('theme')
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function setTheme(theme) {
  body.classList.remove('light', 'dark')
  body.classList.add(theme)
  localStorage.setItem('theme', theme)
}

themeToggle.addEventListener('click', () => {
  setTheme(body.classList.contains('dark') ? 'light' : 'dark')
})

setTheme(getPreferredTheme())

window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    setTheme(e.matches ? 'light' : 'dark')
  }
})

/* ========== API ========== */
async function load() {
  const res = await fetch(API)
  allTodos = await res.json()
  applyFilter()
}

function applyFilter() {
  const filtered = allTodos.filter(t =>
    t.text.toLowerCase().includes(searchQuery)
  )
  if (searchQuery && allTodos.length && !filtered.length) {
    list.innerHTML = '<li class="empty-msg">Sin resultados para "<em>' + searchQuery + '</em>"</li>'
    return
  }
  render(filtered)
}

function render(todos) {
  list.innerHTML = ''
  if (todos.length === 0) {
    list.innerHTML = '<li class="empty-msg">No hay tareas. &iexcl;Agrega una!</li>'
    return
  }
  for (const todo of todos) {
    const li = template.content.cloneNode(true).firstElementChild
    li.dataset.id = todo.id

    const toggle = li.querySelector('[data-toggle]')
    const text = li.querySelector('[data-text]')
    const del = li.querySelector('[data-delete]')

    text.textContent = todo.text || '&nbsp;'

    if (todo.done) {
      toggle.classList.add('done')
      text.classList.add('done')
      toggle.textContent = '\u2713'
    }

    toggle.addEventListener('click', () => toggleTodo(todo.id, todo.done))
    del.addEventListener('click', () => deleteTodo(todo.id))
    text.addEventListener('click', () => editTodo(li, todo.id, text.textContent))

    list.appendChild(li)
  }
}

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase().trim()
  applyFilter()
})

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const text = input.value.trim()
  if (!text) return
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  input.value = ''
  input.focus()
  load()
})

async function toggleTodo(id, wasDone) {
  await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: !wasDone }),
  })
  load()
}

async function deleteTodo(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' })
  load()
}

function editTodo(li, id, currentText) {
  const span = li.querySelector('[data-text]')
  const input = document.createElement('input')
  input.type = 'text'
  input.className = 'todo-edit'
  input.value = currentText
  span.replaceWith(input)
  input.focus()
  input.select()

  function save() {
    const val = input.value.trim()
    if (val && val !== currentText) {
      fetch(`${API}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: val }),
      }).then(load)
    } else {
      load()
    }
  }

  input.addEventListener('blur', save)
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur()
    if (e.key === 'Escape') load()
  })
}

load()
