import Image from "next/image"
import { Hotel } from "@/types/hotel"

export function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <div className="overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60 bg-white transition ">
      <div className="relative h-44 w-full">
        <Image
          src={hotel.image}
          alt={hotel.hotelName}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">
            {hotel.hotelName}
          </h3>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            ⭐ {hotel.rating}
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">${hotel.price}</span>{" "}
          total
        </p>
      </div>
    </div>
  )
}
