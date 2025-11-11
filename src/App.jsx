import {useEffect, useState } from 'react'
import Todo from './components/Todo'
import axios from 'axios'

function App() {
  const [todo,setTodo]=useState([])
  const [title,setTitle]=useState("")
  const API="https://todo-repo-1.onrender.com/api/todo/";

  const fetchTodos=async ()=>{
    const res=await axios.get(API);
    setTodo(res.data);
  };

  const addTodo=async ()=>{
    if(!title.trim()) return;
    await axios.post(API,{title,completed:false});
    setTitle("");
    fetchTodos();
  };

  const toggleComplete =async(todo)=>{
    await axios.put(`&{API}${todo.id}/`,{...todo,completed:!todo.completed})
    fetchTodos()
  };

  const deleteTodo =async(id)=>{
    await axios.delete(`${API}${id}/`);
    fetchTodos();
  }
  const updateTodo=async (id,newTitle)=>{
    const todos=todo.find(t=>t.id===id);
    await axios.put(`${API}${id}/`,{...todos,title:newTitle});
    fetchTodos();
  }
  useEffect(()=>{
    fetchTodos();
  },[]);

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Todo APP</h1>
      <div className="flex gap-2 mb-6">
        <input 
        type="text"
        className="border p-2 rounded w-full"
        placeholder='enter task'
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        />
        <button className="bg-bule-600 hover:bg-blue-700 text-white px-4 rounded" onClick={addTodo}>
          add</button>
      </div>
      <Todo 
      todo={todo}
      toggleComplete={toggleComplete}
      deleteTodo={deleteTodo}
      updateTodo={updateTodo}
      />
     
    </div>
  )
}

export default App;
