export default function SkeletonCard({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-2xl bg-card border border-border p-6 ${className}`}>
      <div className="h-3 w-24 bg-muted rounded-lg mb-4" />
      <div className="h-8 w-40 bg-muted rounded-lg mb-3" />
      <div className="h-3 w-32 bg-muted rounded-lg" />
    </div>
  );
}