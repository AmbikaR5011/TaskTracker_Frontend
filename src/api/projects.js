import { api } from './client'

export async function fetchProjects() {
  const { data } = await api.get('/projects')
  return data
}

export async function createProject(payload) {
  const { data } = await api.post('/projects', payload)
  return data
}

export async function updateProject(id, payload) {
  const { data } = await api.put(`/projects/${id}`, payload)
  return data
}

export async function deleteProject(id) {
  await api.delete(`/projects/${id}`)
}
