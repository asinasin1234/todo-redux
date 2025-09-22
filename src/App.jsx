import { useState } from 'react'
import './App.css'
import {  Card,  CardHeader } from 'react-bootstrap'
import TodoInput from './components/TodoInput/TodoInput'
import TodoList from './components/List/TodoList'

function App() {



  return (
    <>
      
      <Card className="card shadow p-4" style={{ width: "400px" }}>
        <CardHeader>
          <h2>📋 Todo-List</h2>
        </CardHeader>
        <TodoInput/>
        <TodoList/>
      </Card>
    </>
  )
}

export default App
