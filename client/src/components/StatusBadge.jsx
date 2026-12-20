const colors = {
  Reported: '#6c757d',
  'In Progress': '#fd7e14',
  Resolved: '#28a745',
  Rejected: '#dc3545',
};

function StatusBadge({ status }) {
  return (
    <span
      style={{
        background: colors[status] || '#6c757d',
        color: 'white',
        padding: '4px 10px',
        borderRadius: '12px',
        fontSize: '14px',
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;