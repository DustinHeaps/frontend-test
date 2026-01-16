import { Hotel } from "@/types/hotel"
import { HotelCard } from "./HotelCard"

type Props = {
  hotels: Hotel[]
}

export function ResultsGrid({ hotels }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((h) => (
        <HotelCard key={h.id} hotel={h} />
      ))}
    </div>
  )
}
