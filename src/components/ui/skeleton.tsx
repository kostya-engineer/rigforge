export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

export function CardSkeletons({ label = "Загрузка" }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="card-grid">
      {[1, 2, 3].map((id) => <Skeleton className="h-60 rounded-2xl" key={id} />)}
    </div>
  );
}
