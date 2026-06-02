export default function StatusBadge({ status }) {
  const styles = {
    completed: 'bg-success/10 text-success',
    pending: 'bg-warning/10 text-warning',
    failed: 'bg-destructive/10 text-destructive',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize ${styles[status] || 'bg-muted text-muted-foreground'}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'completed' ? 'bg-success' : status === 'pending' ? 'bg-warning' : 'bg-destructive'
      }`} />
      {status}
    </span>
  );
}