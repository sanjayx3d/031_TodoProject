import React, { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [date, setDate] = useState('')

  const addTodo = () => {
    if (input.trim() && date) {
      const newTodo = {
        text: input,
        date: date
      }

      setTodos([...todos, newTodo])
      setInput('')
      setDate('')
    }
  }

  return (
    <div className="container">
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span>{todo.text}</span>
            <small>{todo.date}</small>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App