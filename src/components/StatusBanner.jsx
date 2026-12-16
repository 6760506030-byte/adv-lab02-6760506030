/**
 * Reusable banner for Loading, Error, and Empty UI states.
 * @param {{ type: 'loading' | 'error' | 'empty', title?: string, message: string, actionLabel?: string, onAction?: () => void }} props
 */
export function StatusBanner({ type, title, message, actionLabel, onAction }) {
  const isError = type === 'error';

  return (
    <div
      className={`status-banner status-${type}`}
      role={isError ? 'alert' : 'status'}
      aria-live="polite"
    >
      {type === 'loading' && <span className="spinner" aria-hidden="true" />}
      <div className="status-content">
        {title && <strong className="status-title">{title}</strong>}
        <p className="status-message">{message}</p>
      </div>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
