export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[#f8f1e9]"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* Editorial Warm Header Skeleton */}
      <div className="h-[64px] border-b border-[#ddd0c0] bg-[#f8f1e9]">
        <div className="container flex h-full items-center justify-between gap-4">
          <div className="sk-shimmer h-9 w-36 rounded-lg" />
          <div className="hidden items-center gap-4 lg:flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="sk-shimmer h-3.5 w-14 rounded-full" />
            ))}
          </div>
          <div className="sk-shimmer h-9 w-28 rounded-full" />
        </div>
      </div>

      {/* Editorial Hero Skeleton */}
      <div className="bg-[#f8f1e9] py-12 sm:py-16">
        <div className="container grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="sk-shimmer h-4 w-40 rounded-full" />
            <div className="sk-shimmer h-12 w-full max-w-sm rounded-xl" />
            <div className="sk-shimmer h-4 w-full max-w-md rounded-full" />
            <div className="sk-shimmer h-4 w-3/4 max-w-xs rounded-full" />
            <div className="flex flex-wrap gap-3 pt-3">
              <div className="sk-shimmer h-11 w-36 rounded-full" />
              <div className="sk-shimmer h-11 w-32 rounded-full" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="sk-shimmer aspect-[16/10] w-full rounded-[22px]" />
          </div>
        </div>
      </div>

      {/* Content Cards Grid Skeleton */}
      <div className="border-t border-[#ddd0c0]/70 bg-white py-12 sm:py-16">
        <div className="container">
          <div className="mb-8 space-y-2.5">
            <div className="sk-shimmer h-8 w-56 rounded-lg" />
            <div className="sk-shimmer h-4 w-80 max-w-full rounded-full" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[22px] border border-[#ddd0c0] bg-[#f8f1e9]"
              >
                <div className="sk-shimmer aspect-[16/10] w-full" />
                <div className="space-y-3 bg-white p-5">
                  <div className="sk-shimmer h-6 w-2/3 rounded-md" />
                  <div className="sk-shimmer h-3.5 w-full rounded-full" />
                  <div className="sk-shimmer h-3.5 w-5/6 rounded-full" />
                  <div className="flex items-center justify-between pt-3">
                    <div className="sk-shimmer h-7 w-24 rounded-md" />
                    <div className="sk-shimmer h-10 w-28 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
