function formatDate(dateStr) {
  if (!dateStr) return 'No due date'
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

function isOverdue(dateStr, status) {
  if (!dateStr || status === 'DONE') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(dateStr + 'T00:00:00') < today
}

export default function TaskCard({ task, onEdit, onDelete, onToggleDone }) {
  const overdue = isOverdue(task.dueDate, task.status)

  return (
    <div className="card task-card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div className="form-check me-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={task.status === 'DONE'}
              onChange={() => onToggleDone(task)}
              title="Mark complete"
            />
          </div>

          <div className="flex-grow-1">
            <h5 className={`card-title mb-1 ${task.status === 'DONE' ? 'task-title-done' : ''}`}>
              {task.title}
            </h5>
            {task.description && <p className="card-text text-muted small mb-2">{task.description}</p>}

            <div className="d-flex flex-wrap gap-2 align-items-center">
              <span className={`badge badge-status-${task.status}`}>{task.status}</span>
              <span className={`badge badge-priority-${task.priority}`}>{task.priority}</span>
              <span className="badge bg-light text-dark border">{task.projectName}</span>
              <span className={`small ${overdue ? 'text-danger fw-semibold' : 'text-muted'}`}>
                📅 {formatDate(task.dueDate)} {overdue && '(overdue)'}
              </span>
            </div>
          </div>

          <div className="ms-2 d-flex flex-column gap-2">
            <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
