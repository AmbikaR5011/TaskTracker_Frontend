import { useEffect, useState } from 'react'

const emptyForm = {
  title: '',
  description: '',
  status: 'TODO',
  priority: 'MEDIUM',
  dueDate: '',
  projectId: '',
}

export default function TaskFormModal({ show, task, projects, onClose, onSubmit, serverErrors }) {
  const [form, setForm] = useState(emptyForm)
  const [clientErrors, setClientErrors] = useState({})

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'TODO',
        priority: task.priority || 'MEDIUM',
        dueDate: task.dueDate || '',
        projectId: task.projectId || '',
      })
    } else {
      setForm({ ...emptyForm, projectId: projects[0]?.id || '' })
    }
    setClientErrors({})
  }, [task, show, projects])

  if (!show) return null

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const errors = {}
    if (!form.title.trim()) errors.title = 'Title is required'
    else if (form.title.length > 200) errors.title = 'Title must be at most 200 characters'
    if (form.description && form.description.length > 2000) errors.description = 'Description must be at most 2000 characters'
    if (!form.projectId) errors.projectId = 'Project is required'
    setClientErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      ...form,
      projectId: Number(form.projectId),
      dueDate: form.dueDate || null,
    })
  }

  const errorFor = (field) => clientErrors[field] || serverErrors?.[field]

  return (
    <>
      <div className="modal d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-lg">
          <form className="modal-content" onSubmit={handleSubmit} noValidate>
            <div className="modal-header">
              <h5 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  className={`form-control ${errorFor('title') ? 'is-invalid' : ''}`}
                  value={form.title}
                  onChange={handleChange('title')}
                  maxLength={200}
                />
                {errorFor('title') && <div className="invalid-feedback">{errorFor('title')}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className={`form-control ${errorFor('description') ? 'is-invalid' : ''}`}
                  rows="3"
                  value={form.description}
                  onChange={handleChange('description')}
                  maxLength={2000}
                />
                {errorFor('description') && <div className="invalid-feedback">{errorFor('description')}</div>}
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={handleChange('status')}>
                    <option value="TODO">To do</option>
                    <option value="DOING">Doing</option>
                    <option value="DONE">Done</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Priority</label>
                  <select className="form-select" value={form.priority} onChange={handleChange('priority')}>
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Due date</label>
                  <input
                    type="date"
                    className={`form-control ${errorFor('dueDate') ? 'is-invalid' : ''}`}
                    value={form.dueDate || ''}
                    onChange={handleChange('dueDate')}
                  />
                  {errorFor('dueDate') && <div className="invalid-feedback">{errorFor('dueDate')}</div>}
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Project *</label>
                <select
                  className={`form-select ${errorFor('projectId') ? 'is-invalid' : ''}`}
                  value={form.projectId}
                  onChange={handleChange('projectId')}
                >
                  <option value="">Select a project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                {errorFor('projectId') && <div className="invalid-feedback">{errorFor('projectId')}</div>}
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {task ? 'Save changes' : 'Create task'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  )
}
