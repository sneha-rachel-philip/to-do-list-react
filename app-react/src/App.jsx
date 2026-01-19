import { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  // Load tasks on page load
  useEffect(() => {
    fetch('http://localhost:8000/tasks') // match your backend port
      .then(res => res.json())
      .then(setTasks)
      .catch(() => setTasks([])); // simple fallback
  }, []);

  // Add new task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;

    const res = await fetch('http://localhost:8000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]); // update state
    setTitle(''); // clear input
  };

  const handleDelete = async(id) =>{
    await fetch(`http://localhost:8000/tasks/${id}`, {
      method: 'DELETE'
    });
    setTasks(tasks.filter(task => task.id !== id)); // update state
  }

  const handleUpdate = async(id, newTitle) =>{
    const res = await fetch(`http://localhost:8000/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    });
    const updatedTask = await res.json();
    setTasks(tasks.map(task => task.id === id ? updatedTask : task)); // update state
  }

  return (
    <div>
      <h1>Tasks</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.title}
            <button onClick={() => handleDelete(task.id)}>Delete</button>
            <button onClick={() => {
              const newTitle = prompt("New title:", task.title);  
              if (newTitle !== null) {
                handleUpdate(task.id, newTitle);
              }
            }}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
