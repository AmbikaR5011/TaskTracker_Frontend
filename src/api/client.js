import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// Normalizes backend ApiError shape -> a friendly throwable object the UI can render
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error?.response?.data
    const normalized = {
      status: error?.response?.status,
      message: data?.message || 'Something went wrong. Please try again.',
      fieldErrors: data?.fieldErrors || null,
    }
    return Promise.reject(normalized)
  }
)

export const TaskStatus = ['TODO', 'DOING', 'DONE']
export const TaskPriority = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']
