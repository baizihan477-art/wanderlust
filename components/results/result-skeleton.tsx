export function ResultSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="h-48 rounded-3xl bg-muted animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-40 rounded-2xl bg-muted animate-pulse" />
        <div className="h-40 rounded-2xl bg-muted animate-pulse" />
      </div>
      <div className="h-72 rounded-3xl bg-muted animate-pulse" />
    </div>
  )
}