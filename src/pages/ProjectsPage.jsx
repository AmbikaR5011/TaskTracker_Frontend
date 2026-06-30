import { useEffect, useState } from 'react'
import Alert from '../components/Alert.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { fetchProjects, createProject, updateProject, deleteProject } from '../api/projects.js'

const emptyForm = { name: '', description: '' }

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [successMsg, setSuccessMsg] = useState(null)

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [formErrors, setFormErrors] = useState({})
  const [confirmDelete, setConfirmDelete] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (!successMsg) return
    const t = setTimeout(() => setSuccessMsg(null), 3000)
    return () => clearTimeout(t)
  }, [successMsg])

  const startEdit = (project) => {
    setEditingId(project.id)
    setForm({ name: project.name, description: project.description || '' })
    setFormErrors({})
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
    setFormErrors({})
  }

  const validate = () => {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Name is required'
    else if (form.name.length > 120) errors.name = 'Name must be at most 120 characters'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      if (editingId) {
        await updateProject(editingId, form)
        setSuccessMsg('Project updated.')
      } else {
        await createProject(form)
        setSuccessMsg('Project created.')
      }
      cancelEdit()
      load()
    } catch (err) {
      if (err.fieldErrors) setFormErrors(err.fieldErrors)
      else setError(err.message)
    }
  }

  const handleDeleteConfirmed = async () => {
    try {
      await deleteProject(confirmDelete.id)
      setSuccessMsg('Project deleted.')
      setConfirmDelete(null)
      load()
    } catch (err) {
      setError(err.message)
      setConfirmDelete(null)
    }
  }

  return (
    <div>
      <h2 className="mb-3">Projects</h2>

      <Alert message={error} onClose={() => setError(null)} />
      <Alert message={successMsg} onClose={() => setSuccessMsg(null)} variant="success" />

      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">{editingId ? 'Edit project' : 'New project'}</h5>
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    maxLength={120}
                  />
                  {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className={`form-control ${formErrors.description ? 'is-invalid' : ''}`}
                    rows="3"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    maxLength={500}
                  />
                  {formErrors.description && <div className="invalid-feedback">{formErrors.description}</div>}
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    {editingId ? 'Save changes' : 'Create project'}
                  </button>
                  {editingId && (
                    <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          {loading ? (
            <div className="spinner-overlay">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="list-group">
              {projects.map((p) => (
                <div key={p.id} className="list-group-item d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-semibold">{p.name}</div>
                    {p.description && <div className="text-muted small">{p.description}</div>}
                    <span className="badge bg-light text-dark border mt-1">{p.taskCount} task(s)</span>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(p)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => setConfirmDelete(p)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <div className="text-muted">No projects yet.</div>}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        show={!!confirmDelete}
        title="Delete project"
        body={`Delete "${confirmDelete?.name}"? All of its tasks will be deleted too.`}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  )
}
