import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load tasks", error);
    }
  };

  const handleAdd = async () => {
    if (!title.trim() || !description.trim()) return;
    const newTask = await createTask({ title, description });
    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
  };

  const handleToggle = async (task) => {
    const updatedTask = { ...task, status: task.status === "completed" ? "pending" : "completed" };
    const data = await updateTask(updatedTask);
    setTasks(tasks.map(t => t._id === data._id ? data : t));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>
      <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <input 
          placeholder="Title"
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ padding: "8px" }}
        />
        <input 
          placeholder="Description"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          style={{ padding: "8px" }}
        />
        <button onClick={handleAdd} style={{ padding: "8px", cursor: "pointer" }}>Add Task</button>
      </div>

      <div>
        {tasks.map((t) => (
          <div key={t._id} style={{ borderBottom: "1px solid #ccc", padding: "10px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0", textDecoration: t.status === "completed" ? "line-through" : "none" }}>{t.title}</h3>
              <p style={{ margin: "5px 0", color: "#666" }}>{t.description}</p>
            </div>
            <div>
              <button onClick={() => handleToggle(t)} style={{ marginRight: "10px" }}>
                {t.status === "completed" ? "Mark Pending" : "Mark Completed"}
              </button>
              <button onClick={() => handleDelete(t._id)} style={{ color: "red" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;