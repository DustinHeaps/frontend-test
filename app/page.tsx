"use client"

import { useMemo, useState } from "react"
import { SearchForm, SearchValues } from "@/components/SearchForm"
import { ResultsGrid } from "@/components/ResultsGrid"
import { mockFetchHotels } from "@/lib/mockFetchHotels"
import { Hotel } from "@/types/hotel"
import { SortSelect, SortValue } from "@/components/SortSelect"
import { ResultsSkeleton } from "@/components/ResultsSkeleton"


export default function HomePage() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [sort, setSort] = useState<SortValue>("rating-desc")

  const skeletonCount = hotels.length > 0 && hotels.length

  async function handleSearch(values: SearchValues) {
    setHasSearched(true)
    setIsLoading(true)
    setError(null)
 
    try {
      const results = await mockFetchHotels(values)
      setHotels(results)
    } catch (err) {
      setHotels([])
      setError(err instanceof Error ? err.message : "Unknown error.")
    } finally {
      setIsLoading(false)
    }
  }

  const sortedHotels = useMemo(() => {
    const copy = [...hotels]
    if (sort === "price-asc") return copy.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") return copy.sort((a, b) => b.price - a.price)
    return copy.sort((a, b) => b.rating - a.rating)
  }, [hotels, sort])

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Find your stay
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search hotels with clean UX, validation, and responsive layout.
          </p>
        </header>

        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        <div className="mt-8 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">Results</h2>
          <SortSelect value={sort} onChange={setSort} />
        </div>

        <section className="mt-4">
          
          {isLoading && (
            hotels.length > 0 ? (
              <ResultsSkeleton count={skeletonCount as number} />
            ) : (
              <div className="rounded-2xl border bg-white p-6 text-sm text-slate-600">
                Loading results...
              </div>
          )
           
          )}

          {!isLoading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              {error}
            </div>
          )}

          {!isLoading && !error && hasSearched && sortedHotels.length === 0 && (
            <div className="rounded-2xl border bg-white p-6 text-sm text-slate-600">
              No results found. Try a different destination.
            </div>
          )}

          {!isLoading && !error && sortedHotels.length > 0 && (
            <ResultsGrid hotels={sortedHotels} />
          )}

          {!hasSearched && (
            <div className="mt-4 rounded-2xl border bg-white p-6 text-sm text-slate-600">
              Enter your trip details and click search to see results.
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
