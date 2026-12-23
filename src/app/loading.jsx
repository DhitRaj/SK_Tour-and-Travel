export default function Loading() {
  return (
    <div
      className="min-h-screen bg-ivory"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* Navy Brand Header Skeleton */}
      <div
        className="h-[70px] border-b border-gold/30"
        style={{ background: 'linear-gradient(90deg, #102a44 0%, #173b5e 52%, #1d4b75 100%)' }}
      >
        <div className="container flex h-full items-center justify-between gap-4">
          <div className="sk-shimmer-dark h-10 w-36 rounded-lg" />
          <div className="hidden items-center gap-4 lg:flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="sk-shimmer-dark h-3.5 w-14 rounded-full" />
            ))}
          </div>
          <div className="sk-shimmer-dark h-9 w-24 rounded-md" />
        </div>
      </div>

      {/* Hero Band Skeleton */}
      <div className="bg-navy py-12 sm:py-16">
        <div className="container space-y-4">
          <div className="sk-shimmer-dark h-5 w-32 rounded-full" />
          <div className="sk-shimmer-dark h-10 w-full max-w-xl rounded-xl sm:h-12" />
          <div className="sk-shimmer-dark h-4 w-full max-w-2xl rounded-full" />
          <div className="sk-shimmer-dark h-4 w-3/4 max-w-md rounded-full" />
          <div className="flex flex-wrap gap-3 pt-3">
            <div className="sk-shimmer-dark h-11 w-40 rounded-lg" />
            <div className="sk-shimmer-dark h-11 w-36 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Content Cards Grid Skeleton */}
      <div className="container py-12 sm:py-16">
        <div className="mb-8 space-y-2.5">
          <div className="sk-shimmer h-8 w-56 rounded-lg" />
          <div className="sk-shimmer h-4 w-80 max-w-full rounded-full" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-line bg-card shadow-card"
            >
              <div className="sk-shimmer aspect-[16/10] w-full" />
              <div className="space-y-3 p-5">
                <div className="sk-shimmer h-6 w-2/3 rounded-md" />
                <div className="sk-shimmer h-3.5 w-full rounded-full" />
                <div className="sk-shimmer h-3.5 w-5/6 rounded-full" />
                <div className="flex items-center justify-between pt-3">
                  <div className="sk-shimmer h-7 w-24 rounded-md" />
                  <div className="sk-shimmer h-10 w-28 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
