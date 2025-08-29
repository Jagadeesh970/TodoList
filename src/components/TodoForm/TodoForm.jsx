import React, { useRef, useState } from 'react'
import './TodoForm.css';

const TodoForm = ({addTodo}) => {
  const inputRef=useRef();
  const handleSubmit=(event)=>{
    event.preventDefault();
    // console.dir(event.target[0].value);
    // console.dir(inputRef.current.value);
    const newTodo=inputRef.current.value.trim();
    if(newTodo){
      addTodo(newTodo);
      inputRef.current.value="";
    }
  }
  
  return (
    <div className='form-container'>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Todo' ref={inputRef}/>
        <button>Add</button>
      </form>
    </div>
  )
}

export default TodoForm
