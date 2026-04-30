const BASE_URL = "http://localhost:5000";

const getHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` })
    };
};

export const getTasks = async () => {
    const response = await fetch(`${BASE_URL}/tasks`, {
        headers: getHeaders()
    });
    return response.json();
}

export const createTask = async (taskData) => {
    const response = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(taskData),
    });
    return response.json();
}

export const updateTask = async (task) => {
    const response = await fetch(`${BASE_URL}/tasks/${task._id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(task),
    });
    return response.json();
}

export const deleteTask = async (id) => {
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
    });
    return response.json();
}

export const loginUser = async (credentials) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
    });
    return response.json();
};

export const registerUser = async (userData) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
    });
    return response.json();
};