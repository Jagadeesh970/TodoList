import React, { useEffect, useState } from 'react'
import './TodoApp.css';
import TodoForm from '../TodoForm/TodoForm';
import { v4 as uuidv4 } from 'uuid';
import TodoList from '../TodoList/TodoList';
const TodoApp = () => {
  const [todos,setTodos]=useState(() => {
    try {
      const storedTodos = localStorage.getItem('todos');
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch (err) {
      console.error('Failed to load todos from localStorage:', err);
      return [];
    }
  });
  // useEffect(() => {
  //   try {
  //     const storedTodos = localStorage.getItem('todos');
  //   if (storedTodos) {
  //     const parsedTodos = JSON.parse(storedTodos); // parse string to array
  //     if (Array.isArray(parsedTodos)) {
  //       setTodos(parsedTodos);
  //     }
  //   }
  //   } catch (err) {
  //     console.error('Failed to load todos from localStorage:', err);
  //     setTodos([]);
  //   }
  // }, []);

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos));
  },[todos]);

  const handleAddTodo=(newTodo)=>{
    const newObj={
      id:uuidv4(),
      task:newTodo,
      completed:false
    }
    setTodos((prevTodo)=>[...prevTodo,newObj]);
  }

  const toggleTodo=(id)=>{
    setTodos(
      todos.map((todo)=>todo.id===id?{...todo,completed:!todo.completed}:todo)
    );

  };

  const deleteTodo=(id)=>{
    setTodos(
      todos.filter((todo=>todo.id!=id))
    );
  }
 
  return (
    <div className="main-container">
      
      <div className='app-container'>
      <TodoForm addTodo={handleAddTodo}/>
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
    </div>
    </div>
  )
}

export default TodoApp;
