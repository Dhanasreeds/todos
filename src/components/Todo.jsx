import React,{useState} from "react";

function Todo({todo,toggleComplete,deleteTodo,updateTodo}) {
    const [editingId,setEditingId]=useState(null);
    const [newTitle,setNewTitle]=useState("")

    const startEdit=(todo)=>{
        setEditingId(todo.id);
        setNewTitle(todo.title);
    };

    const saveEdit=(id)=>{
        updateTodo(id,newTitle);
        setEditingId(null);
    }

    return(
        <div>
            <ul className="space-y-2">
                {todo.map((todos)=>(
                    <li key={todos.id} className="flex items-center justify-between bg-gray-100 p-3 rounded shadow-sm" >


                     {editingId === todos.id ? (
            <input
              className="border p-1 rounded w-full mr-2"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          ) : (
            <span
              onClick={() => toggleComplete(todos)}
              className={`cursor-pointer ${todos.completed ? "line-through text-gray-500" : ""}`}
            >
              {todos.title}
            </span>
          )}

          <div className="flex gap-3">
            {editingId === todos.id ? (
              <button className="text-green-600" onClick={() => saveEdit(todos.id)}>Save</button>
            ) : (
              <button className="text-blue-600" onClick={() => startEdit(todos)}>Edit</button>
            )}
            <button className="text-red-600" onClick={() => deleteTodo(todos.id)}>Delete</button>
          </div>

        </li>
                ))

                }
            </ul>

        </div>
    )
}

export default Todo;