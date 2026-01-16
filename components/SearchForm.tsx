"use client"

import { useMemo, useState } from "react"

export type SearchValues = {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
}

type Props = {
  onSearch: (values: SearchValues) => void
  isLoading: boolean
}

export function SearchForm({ onSearch, isLoading }: Props) {
  const [values, setValues] = useState<SearchValues>({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const minCheckOut = useMemo(() => values.checkIn || undefined, [values.checkIn])

  function validate(v: SearchValues) {
    const nextErrors: Record<string, string> = {}

    if (!v.destination.trim()) nextErrors.destination = "Destination is required."
    if (!v.checkIn) nextErrors.checkIn = "Check-in date is required."
    if (!v.checkOut) nextErrors.checkOut = "Check-out date is required."

    if (v.checkIn && v.checkOut) {
      const inDate = new Date(v.checkIn)
      const outDate = new Date(v.checkOut)
      if (outDate <= inDate) {
        nextErrors.checkOut = "Check-out must be after check-in."
      }
    }

    if (!v.guests || v.guests < 1) nextErrors.guests = "Guests must be at least 1."

    return nextErrors
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return
    onSearch(values)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border bg-white p-4 shadow-sm md:p-6"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label className="text-sm font-medium text-slate-700">
            Destination
          </label>
          <input
            value={values.destination}
            onChange={(e) =>
              setValues((p) => ({ ...p, destination: e.target.value }))
            }
            placeholder="e.g. Miami"
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.destination
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-200 focus:ring-slate-200"
            }`}
          />
          {errors.destination && (
            <p className="mt-1 text-xs text-red-500">{errors.destination}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Check-in</label>
          <input
            type="date"
            value={values.checkIn}
            onChange={(e) =>
              setValues((p) => ({ ...p, checkIn: e.target.value }))
            }
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.checkIn
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-200 focus:ring-slate-200"
            }`}
          />
          {errors.checkIn && (
            <p className="mt-1 text-xs text-red-500">{errors.checkIn}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Check-out</label>
          <input
            type="date"
            value={values.checkOut}
            min={minCheckOut}
            onChange={(e) =>
              setValues((p) => ({ ...p, checkOut: e.target.value }))
            }
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.checkOut
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-200 focus:ring-slate-200"
            }`}
          />
          {errors.checkOut && (
            <p className="mt-1 text-xs text-red-500">{errors.checkOut}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Guests</label>
          <input
            type="number"
            min={1}
            value={values.guests}
            onChange={(e) =>
              setValues((p) => ({ ...p, guests: Number(e.target.value) }))
            }
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.guests
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-200 focus:ring-slate-200"
            }`}
          />
          {errors.guests && (
            <p className="mt-1 text-xs text-red-500">{errors.guests}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  )
}
