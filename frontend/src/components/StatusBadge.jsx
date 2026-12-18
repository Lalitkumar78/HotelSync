const StatusBadge = ({ status }) => (
  <span className={`badge status-${status}`}>{status?.replace(/_/g, " ")}</span>
);

export default StatusBadge;
