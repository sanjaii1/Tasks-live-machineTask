const BASE_URL = "http://localhost:5000";

export const getTasks = async () => {
    const response = await fetch(`${BASE_URL}/tasks`);
    return response.json();
}

export const createTask = async (taskData) => {
    const response = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
    });
    return response.json();
}

export const updateTask = async (task) => {
    const response = await fetch(`${BASE_URL}/tasks/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
    });
    return response.json();
}

export const deleteTask = async (id) => {
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "DELETE",
    });
    return response.json();
}