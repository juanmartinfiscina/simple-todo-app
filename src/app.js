const express = require('express')
const path = require('path')
const todoRoutes = require('./routes/todos.routes')
const errorHandler = require('./middleware/errorHandler')

const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, '..', 'public')))

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'about.html'))
})

app.use('/api/todos', todoRoutes)

app.use(errorHandler)

module.exports = app
