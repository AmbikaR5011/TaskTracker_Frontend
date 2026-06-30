import { api } from './client'

export async function fetchTasks({ status, priority, projectId, search, page = 0, size = 10, sortBy = 'dueDate', sortDir = 'asc' } = {}) {
  const params = { page, size, sortBy, sortDir }
  if (status) params.status = status
  if (priority) params.priority = priority
  if (projectId) params.projectId = projectId
  if (search) params.search = search

  const { data } = await api.get('/tasks', { params })
  return data
}

export async function fetchTask(id) {
  const { data } = await api.get(`/tasks/${id}`)
  return data
}

export async function createTask(payload) {
  const { data } = await api.post('/tasks', payload)
  return data
}

export async function updateTask(id, payload) {
  const { data } = await api.put(`/tasks/${id}`, payload)
  return data
}

export async function updateTaskStatus(id, status) {
  const { data } = await api.patch(`/tasks/${id}/status`, { status })
  return data
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`)
}
