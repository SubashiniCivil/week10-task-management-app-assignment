const API_URL = "http://localhost:5000/api";

export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

export const fetchTasks = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:5000/api/tasks", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return data;
};


export const createTask = async (task) => {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:5000/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const text = await response.text(); // 👈 read as text first

  let data;
  try {
    data = JSON.parse(text); // 👈 try converting to JSON
  } catch {
    throw new Error("Server error. Please try again.");
  }

  if (!response.ok) {
    throw new Error(data.message || "Failed to create task");
  }

  return data;
};


export const deleteTask = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
};

export const updateTaskStatus = async (taskId, status) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `http://localhost:5000/api/tasks/${taskId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update status");
  }

  return data;
};
