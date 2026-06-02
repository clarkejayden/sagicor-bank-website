export function Skeleton({ className = '', rows = 1 }) {
  if (rows > 1) {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className={`skeleton h-10 ${className}`} aria-hidden="true" />
        ))}
      </div>
    );
  }
  return <div className={`skeleton h-10 ${className}`} aria-hidden="true" aria-label="Loading" />;
}

export function TableSkeleton({ rows = 3, cols = 4 }) {
  return (
    <div className="space-y-3" aria-label="Loading table data">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className="skeleton h-8 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}
