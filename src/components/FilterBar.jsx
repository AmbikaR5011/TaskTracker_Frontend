export default function FilterBar({ filters, onChange, projects }) {
  const handle = (field) => (e) => onChange({ ...filters, [field]: e.target.value, page: 0 })

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <div className="col-md-3">
            <label className="form-label small text-muted">Search title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handle('search')}
            />
          </div>

          <div className="col-md-2">
            <label className="form-label small text-muted">Status</label>
            <select className="form-select" value={filters.status} onChange={handle('status')}>
              <option value="">All</option>
              <option value="TODO">To do</option>
              <option value="DOING">Doing</option>
              <option value="DONE">Done</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label small text-muted">Priority</label>
            <select className="form-select" value={filters.priority} onChange={handle('priority')}>
              <option value="">All</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label small text-muted">Project</label>
            <select className="form-select" value={filters.projectId} onChange={handle('projectId')}>
              <option value="">All</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label small text-muted">Sort by due date</label>
            <select className="form-select" value={filters.sortDir} onChange={handle('sortDir')}>
              <option value="asc">Earliest first</option>
              <option value="desc">Latest first</option>
            </select>
          </div>

          <div className="col-md-1 text-end">
            <button
              className="btn btn-outline-secondary w-100"
              onClick={() => onChange({ status: '', priority: '', projectId: '', search: '', sortDir: 'asc', page: 0 })}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
