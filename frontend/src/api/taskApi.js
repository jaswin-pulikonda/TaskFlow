// taskApi.js — every conversation with the backend lives here.
// The frontend calls these functions; they make HTTP requests to
// /api/tasks, which Vite's proxy forwards to http://localhost:5000.

import axios from 'axios'

// Create one shared axios instance with the base URL.
const api = axios.create({
  baseURL: '/api',
})

// GET /tasks?status=...&priority=...
// filters is an object like { status: 'pending', priority: 'High' }
export async function fetchTasks(filters = {}) {
  const response = await api.get('/tasks', { params: filters })
  return response.data
}

// POST /tasks — body is the new task's fields
export async function createTask(taskData) {
  const response = await api.post('/tasks', taskData)
  return response.data
}

// PUT /tasks/:id — body contains the fields to change
export async function updateTask(id, taskData) {
  const response = await api.put(`/tasks/${id}`, taskData)
  return response.data
}

// DELETE /tasks/:id
export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`)
  return response.data
}
