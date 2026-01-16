import { mockHotels } from "./mockHotels"
import { Hotel } from "@/types/hotel"

type SearchParams = {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
}

export async function mockFetchHotels(params: SearchParams): Promise<Hotel[]> {
  await new Promise((r) => setTimeout(r, 900))

  // simulate error sometimes (optional)
  if (params.destination.toLowerCase().includes("error")) {
    throw new Error("Something went wrong fetching results.")
  }

  // simple filter example
  const destination = params.destination.trim().toLowerCase()

  if (!destination) return []

  return mockHotels.filter((h) =>
    h.hotelName.toLowerCase().includes(destination)
  )
}
