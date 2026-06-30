import { useEffect, useState, useCallback } from 'react'
import FilterBar from '../components/FilterBar.jsx'
import TaskCard from '../components/TaskCard.jsx'
import TaskFormModal from '../components/TaskFormModal.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import PaginationBar from '../components/PaginationBar.jsx'
import Alert from '../components/Alert.jsx'
import { fetchTasks, createTask, updateTask, updateTaskStatus, deleteTask } from '../api/tasks.js'
import { fetchProjects } from '../api/projects.js'

const initialFilters = { status: '', priority: '', projectId: '', search: '', sortDir: 'asc', page: 0 }

export default function TasksPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [tasksPage, setTasksPage] = useState({ content: [], page: 0, totalPages: 0 })
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [successMsg, setSuccessMsg] = useState(null)

  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formErrors, setFormErrors] = useState(null)

  const [confirmDelete, setConfirmDelete] = useState(null)

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTasks({
        status: filters.status || undefined,
        priority: filters.priority || undefined,
        projectId: filters.projectId || undefined,
        search: filters.search || undefined,
        page: filters.page,
        sortBy: 'dueDate',
        sortDir: filters.sortDir,
      })
      setTasksPage(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchProjects().then(setProjects).catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  useEffect(() => {
    if (!successMsg) return
    const t = setTimeout(() => setSuccessMsg(null), 3000)
    return () => clearTimeout(t)
  }, [successMsg])

  const openCreate = () => {
    setEditingTask(null)
    setFormErrors(null)
    setShowForm(true)
  }

  const openEdit = (task) => {
    setEditingTask(task)
    setFormErrors(null)
    setShowForm(true)
  }

  const handleFormSubmit = async (payload) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, payload)
        setSuccessMsg('Task updated.')
      } else {
        await createTask(payload)
        setSuccessMsg('Task created.')
      }
      setShowForm(false)
      loadTasks()
    } catch (err) {
      if (err.fieldErrors) {
        setFormErrors(err.fieldErrors)
      } else {
        setError(err.message)
        setShowForm(false)
      }
    }
  }

  const handleToggleDone = async (task) => {
    try {
      await updateTaskStatus(task.id, task.status === 'DONE' ? 'TODO' : 'DONE')
      loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDeleteConfirmed = async () => {
    try {
      await deleteTask(confirmDelete.id)
      setSuccessMsg('Task deleted.')
      setConfirmDelete(null)
      loadTasks()
    } catch (err) {
      setError(err.message)
      setConfirmDelete(null)
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Tasks</h2>
        <button className="btn btn-primary" onClick={openCreate} disabled={projects.length === 0}>
          + New Task
        </button>
      </div>

      <Alert message={error} onClose={() => setError(null)} />
      <Alert message={successMsg} onClose={() => setSuccessMsg(null)} variant="success" />

      {projects.length === 0 && !loading && (
        <div className="alert alert-warning">
          You need at least one project before creating tasks. Head over to the{' '}
          <a href="/projects">Projects</a> page to create one.
        </div>
      )}

      <FilterBar filters={filters} onChange={setFilters} projects={projects} />

      {loading ? (
        <div className="spinner-overlay">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : tasksPage.content.length === 0 ? (
        <div className="text-center text-muted py-5">No tasks match your filters.</div>
      ) : (
        <>
          {tasksPage.content.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEdit}
              onDelete={setConfirmDelete}
              onToggleDone={handleToggleDone}
            />
          ))}
          <PaginationBar
            page={tasksPage.page}
            totalPages={tasksPage.totalPages}
            onPageChange={(p) => setFilters({ ...filters, page: p })}
          />
        </>
      )}

      <TaskFormModal
        show={showForm}
        task={editingTask}
        projects={projects}
        onClose={() => setShowForm(false)}
        onSubmit={handleFormSubmit}
        serverErrors={formErrors}
      />

      <ConfirmModal
        show={!!confirmDelete}
        title="Delete task"
        body={`Are you sure you want to delete "${confirmDelete?.title}"? This cannot be undone.`}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  )
}
