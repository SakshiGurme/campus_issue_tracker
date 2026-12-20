function StatusBadge({ status }) {
  const cls = 'badge badge-' + status.toLowerCase().replace(' ', '-');
  return <span className={cls}>{status}</span>;
}

export default StatusBadge;