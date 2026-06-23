export function SkeletonBox({ className = "" }: { className?: string }) {
  return <div className={`skeleton-shimmer rounded-lg ${className}`} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-card">
      <SkeletonBox className="aspect-square w-full rounded-xl" />
      <div className="mt-4 space-y-3">
        <SkeletonBox className="h-3 w-20" />
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-2/3" />
        <div className="flex items-center justify-between pt-2">
          <SkeletonBox className="h-5 w-16" />
          <SkeletonBox className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      <SkeletonBox className="aspect-square w-full rounded-3xl" />
      <div className="space-y-5">
        <SkeletonBox className="h-3 w-24" />
        <SkeletonBox className="h-9 w-3/4" />
        <SkeletonBox className="h-5 w-40" />
        <SkeletonBox className="h-24 w-full" />
        <SkeletonBox className="h-10 w-32" />
        <SkeletonBox className="h-12 w-full" />
      </div>
    </div>
  );
}
