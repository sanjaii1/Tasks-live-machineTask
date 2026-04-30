import React, { useState, useEffect } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "../services/api";

const TaskList = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      if (data.error || data.message === "Token is not valid") {
          onLogout();
          return;
      }
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load tasks", error);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) return;

    if (editingTask) {
      const updatedTask = { ...editingTask, title, description };
      const data = await updateTask(updatedTask);
      setTasks(tasks.map(t => t._id === data._id ? data : t));
      setEditingTask(null);
    } else {
      const data = await createTask({ title, description });
      setTasks([...tasks, data]);
    }

    setTitle("");
    setDescription("");
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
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
    <div style={{ padding: "40px 20px", maxWidth: "700px", margin: "0 auto", fontFamily: "'Inter', sans-serif", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#111827", fontSize: "2rem", fontWeight: "800", margin: 0 }}>Tasks</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ fontSize: "14px", color: "#6b7280" }}>Hi, {user.name}</span>
            <button onClick={onLogout} style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #d1d5db", background: "white", cursor: "pointer", fontSize: "14px" }}>Logout</button>
          </div>
        </div>
        
        <div style={{ marginBottom: "30px", display: "flex", flexDirection: "column", gap: "15px" }}>
          <input 
            placeholder="What needs to be done?"
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #d1d5db", fontSize: "16px", outline: "none" }}
          />
          <textarea 
            placeholder="Add a detailed description..."
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #d1d5db", fontSize: "16px", outline: "none", minHeight: "100px", resize: "vertical" }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button 
              onClick={handleSubmit} 
              style={{ 
                flex: 1,
                padding: "12px", 
                cursor: "pointer", 
                backgroundColor: "#4f46e5", 
                color: "white", 
                border: "none", 
                borderRadius: "8px", 
                fontWeight: "600",
                fontSize: "16px"
              }}
            >
              {editingTask ? "Update Task" : "Add Task"}
            </button>
            {editingTask && (
              <button 
                onClick={handleCancelEdit} 
                style={{ 
                  padding: "12px 20px", 
                  cursor: "pointer", 
                  backgroundColor: "#ef4444", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "8px", 
                  fontWeight: "600"
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {tasks.map((t) => (
            <div key={t._id} style={{ 
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb", 
              borderRadius: "12px",
              padding: "20px", 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center"
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  margin: "0 0 8px 0", 
                  textDecoration: t.status === "completed" ? "line-through" : "none",
                  color: t.status === "completed" ? "#9ca3af" : "#111827",
                  fontSize: "1.25rem"
                }}>
                  {t.title}
                </h3>
                <p style={{ margin: "0", color: "#6b7280", fontSize: "0.95rem", lineHeight: "1.5" }}>{t.description}</p>
              </div>
              <div style={{ display: "flex", gap: "8px", marginLeft: "20px" }}>
                <button 
                  onClick={() => handleToggle(t)} 
                  style={{ 
                    padding: "8px 12px", 
                    borderRadius: "6px", 
                    border: "1px solid #e5e7eb",
                    backgroundColor: t.status === "completed" ? "#f3f4f6" : "#ecfdf5",
                    color: t.status === "completed" ? "#4b5563" : "#059669",
                    cursor: "pointer",
                    fontWeight: "500"
                  }}
                >
                  {t.status === "completed" ? "Undo" : "Complete"}
                </button>
                <button 
                  onClick={() => handleEdit(t)} 
                  style={{ 
                    padding: "8px 12px", 
                    borderRadius: "6px", 
                    border: "1px solid #e5e7eb",
                    backgroundColor: "#eff6ff",
                    color: "#2563eb",
                    cursor: "pointer",
                    fontWeight: "500"
                  }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(t._id)} 
                  style={{ 
                    padding: "8px 12px", 
                    borderRadius: "6px", 
                    border: "1px solid #fee2e2",
                    backgroundColor: "#fef2f2",
                    color: "#dc2626",
                    cursor: "pointer",
                    fontWeight: "500"
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px", color: "#9ca3af" }}>
              <p>No tasks yet. Add one above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
