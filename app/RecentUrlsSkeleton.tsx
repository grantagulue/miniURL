export function RecentUrlsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading recent URLs">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3.5 shadow-2xs"
        >
          {/* Left: Short URL placeholder */}
          <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />

          {/* Right: Copy icon + view count placeholders */}
          <div className="flex items-center gap-4">
            <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}