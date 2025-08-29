import React from 'react'
import './TodoList.css';
import Todo from '../Todo/Todo';
const TodoList = ({todos,toggleTodo,deleteTodo}) => {
  // console.log("from todolis: ",todos);
  return (
    <div className='list-container'>
      <ul>
        {
          todos.map((todo,index)=>{
            return(
              <li key={todo.id}>
                <Todo todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
                
              </li>
            )
          })
        }
      </ul>
    </div>
  )
}

export default TodoList
