import React, { useEffect, useState } from 'react'
import axios from 'axios';
import {MdOutlineDone} from 'react-icons/md'
import {IoClose} from 'react-icons/io5'
import {MdModeEditOutline} from 'react-icons/md'
import {FaTrash} from 'react-icons/fa6'

function App() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState('');

  const addTodo = async (e) => {
    e.preventDefault();
    if(!newTodo.trim()) return;

    try{
      const response = await axios.post(backendUrl + '/api/todos', {text: newTodo});
      setTodos([...todos, response.data]);
      setNewTodo('');
    }catch(error){
      console.log('Error in adding task: ', error);
    }
  }

  const fetchTodos = async (req, res) => {
    try{
        const response = await axios.get(backendUrl + '/api/todos');
        setTodos(response.data);
    }catch(error){
      console.log('Error fetching todos: ', error);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, [])

  const startEditing = (todo) => {
    setEditingTodo(todo._id);
    setEditedText(todo.text);
  }

  const saveEdit = async (id) => {
    try{
      const response = await axios.patch(backendUrl + `/api/todos/${id}`, {text: editedText});
      setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
      setEditingTodo(null);
    }catch(error){
      cpnsole.log('Error Updating Todo: ', error);
    }
  }

  const deleteTask = async (id) => {
    try{
      await axios.delete(backendUrl + `/api/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    }catch(error){
      console.log('Error in deleting Task: ', error);
    }
  }

  const toggleTodo = async (id) => {
    try{
      const todo = todos.find((t) => t._id === id);
      const response = await axios.patch(backendUrl + `/api/todos/${id}`, {completed: !todo.completed});
      setTodos(todos.map((t) => t._id === id ? response.data : t))
    }catch(error){
      console.log('Error toggling todo: ', error);
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from bg-gray-100 to-gray-300 flex items-center justify-center'>
        <div className='max-w-lg w-full bg-white shadow-xl rounded-2xl p-6'>
          <h1 className='text-gray-700 text-4xl font-bold mb-6 text-center'>Task Manager</h1>

          <form action="" onSubmit={addTodo} className='flex items-center gap-2 border border-gray-200 rounded-xl p-2 shadow-sm mb-8'>
            <input className='outline-none px-3 py-2 text-gray-700 placeholder-gray-400 flex-1' type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} placeholder='What needs to be done?' required/>

            <button type='submit' className='cursor-pointer border-1 border-gray-700 bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded-lg'>Add Task</button>
          </form>

          <div>
            {todos.length === 0 ? ( 
                <div></div> 
              ) : (
                <div className='flex flex-col gap-4'>
                  {todos.map((todo) => (
                    <div key={todo._id}>
                      {editingTodo === todo._id ? (
                        <div className='flex items-center gap-x-3'>
                          <input className='flex-1 px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-gray-300 text-gray-700 shadow-inner' type="text" value={editedText} onChange={(e) => setEditedText(e.target.value)}/>
                          <div className='flex gap-2'>
                            <button className='bg-gray-500 rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-gray-600 ring-1 ring-gray-700' onClick={() => saveEdit(todo._id)}><MdOutlineDone/></button>
                            <button className='bg-gray-500 rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-gray-600 ring-1 ring-gray-700' onClick={() => setEditingTodo(null)}><IoClose/></button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className='flex items-center justify-between'>
                              <div className='flex items-center gap-x-4 overflow-hidden'>
                                <button onClick={() => toggleTodo(todo._id)} className={`h-5 w-5 rounded-full border flex items-center justify-center hover:border-gray-700 cursor-pointer flex-shrink-0 ${todo.completed ? "border-gray-700 bg-gray-500 text-white": "border-gray-400"}`}>
                                {todo.completed && <MdOutlineDone/>}
                                </button>
                                <span className='text-gray-700 font-medium truncate'>{todo.text}</span>
                              </div>
                            <div className='flex gap-2'>
                              <button className='text-gray-500 p-2 cursor-pointer hover:text-gray-600' onClick={() => startEditing(todo)}><MdModeEditOutline/></button> 
                              <button className='text-gray-500 p-2 cursor-pointer hover:text-gray-600' onClick={() => deleteTask(todo._id)}><FaTrash/></button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div> 
            )}
          </div>
        </div>
    </div>
  )
}

export default App
