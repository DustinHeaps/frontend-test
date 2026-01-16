export function HotelCardSkeleton() {
    return (
      <div className="overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60 bg-white">
        <div className="h-44 w-full animate-pulse bg-slate-200" />
  
        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-6 w-14 animate-pulse rounded-full bg-slate-200" />
          </div>
  
          <div className="mt-3 h-4 w-24 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    )
  }