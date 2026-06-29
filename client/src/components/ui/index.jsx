// src/components/ui/index.jsx
// Barrel of small reusable primitives

export function Spinner({ size = 20 }) {
  return (
    <div style={{ width: size, height: size, border: '2px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
  );
}

export function Alert({ type = 'error', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>;
}

export function Badge({ variant = 'blue', children }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

export function EmptyState({ icon, message }) {
  return (
    <div className="empty-state">
      {icon}
      <p>{message}</p>
    </div>
  );
}

export function Modal({ title, onClose, children, actions }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2 className="modal-title">{title}</h2>
        {children}
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

export function FormGroup({ label, error, children }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      {children}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

export function ConfirmDialog({ message, onConfirm, onCancel, loading }) {
  return (
    <Modal title="Confirm Action" onClose={onCancel} actions={
      <>
        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Confirm'}
        </button>
      </>
    }>
      <p style={{ color: 'var(--text-muted)' }}>{message}</p>
    </Modal>
  );
}
