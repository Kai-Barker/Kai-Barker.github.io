export const Status = ({ status }: { status?: 'online' | 'offline' }) => status && (
  <span className={`status ${status}`}>{status === 'online' ? 'Online' : 'Offline'}</span>
)
