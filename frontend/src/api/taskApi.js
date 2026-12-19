
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Extract a meaningful error message from API responses
const handleApiError = (error) => {
  if (error.response) {
    throw new Error(
      error.response.data?.message || "Something went wrong."
    );
  }

  if (error.request) {
    throw new Error(
      "Unable to connect to the server. Please check your connection."
    );
  }

  throw new Error(error.message || "An unexpected error occurred.");
};

export async function fetchTasks(filters = {}) {
  try {
    const response = await api.get("/tasks", { params: filters });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function createTask(taskData) {
  try {
    const response = await api.post("/tasks", taskData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function updateTask(id, taskData) {
  try {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function deleteTask(id) {
  try {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}
