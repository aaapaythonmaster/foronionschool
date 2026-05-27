/**
 * 加载骨架屏
 */
export default function SkeletonLoader() {
  return (
    <div className="space-y-4">
      {/* 标题卡片骨架 */}
      <div className="rounded-card bg-white p-6 shadow-card">
        <div className="skeleton-shimmer mb-3 h-7 w-3/4 rounded" />
        <div className="flex gap-3">
          <div className="skeleton-shimmer h-6 w-20 rounded-badge" />
          <div className="skeleton-shimmer h-6 w-24 rounded" />
        </div>
      </div>

      {/* 分镜卡片骨架 */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-card bg-white p-5 shadow-card">
          <div className="flex gap-4">
            <div className="skeleton-shimmer h-8 w-8 shrink-0 rounded-full" />
            <div className="flex-1 space-y-3">
              <div className="skeleton-shimmer h-4 w-full rounded" />
              <div className="skeleton-shimmer h-4 w-5/6 rounded" />
              <div className="skeleton-shimmer h-4 w-4/6 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
