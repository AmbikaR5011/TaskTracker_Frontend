export default function Alert({ message, onClose, variant = 'danger' }) {
  if (!message) return null
  return (
    <div className={`alert alert-${variant} alert-dismissible fade show`} role="alert">
      {message}
      {onClose && (
        <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
      )}
    </div>
  )
}
