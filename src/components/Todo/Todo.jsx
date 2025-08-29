import React from 'react'
import "./Todo.css";
const Todo = ({todo,toggleTodo,deleteTodo}) => {
  // console.dir(todo);
  return (
   
    <div className='todo-contanier'>
      <div className="task"><p>{todo.task}</p></div>
      <div className="box">
        <input type="checkbox" 
        checked={todo.completed}
        onChange={()=>toggleTodo(todo.id)}
      />
      <button onClick={()=>deleteTodo(todo.id)}>delete</button>
      </div>
    </div>
  
  )
}

export default Todo
