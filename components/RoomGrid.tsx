import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { Room } from "@/lib/rooms";

export default function RoomGrid({
  rooms,
  isBuffering,
  checkIn,
  checkOut,
  emptyMessage = "Try adjusting your dates or guest count.",
}: {
  rooms: Room[];
  isBuffering: boolean;
  checkIn?: string;
  checkOut?: string;
  emptyMessage?: string;
}) {
  const bookingQuery = new URLSearchParams({
    ...(checkIn ? { checkIn } : {}),
    ...(checkOut ? { checkOut } : {}),
  }).toString();

  if (isBuffering) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            className="animate-pulse rounded-2xl overflow-hidden border border-[#1F2A1E]/10 bg-[#FBF9F4]"
          >
            <div className="aspect-[16/10] bg-[#EAE6DC]" />
            <div className="p-6 space-y-3">
              <div className="h-6 w-2/3 rounded bg-[#EAE6DC]" />
              <div className="h-4 w-1/2 rounded bg-[#EAE6DC]" />
              <div className="h-9 w-36 rounded-full bg-[#EAE6DC] mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!rooms.length) {
    return (
      <div className="rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-8 text-center">
        <h3 className="font-serif text-xl text-[#1F2A1E]">No rooms match these filters</h3>
        <p className="text-sm text-[#5A6358] mt-2">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {rooms.map((room) => {
        const canBook = room.status === "available";
        return (
          <article
            key={room.id}
            className="bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#1F2A1E]/10"
          >
            <div className="aspect-[16/10]">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-2xl font-medium text-[#1F2A1E]">{room.name}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    canBook ? "bg-[#E6EEE3] text-[#263B25]" : "bg-[#EEE8DF] text-[#765A40]"
                  }`}
                >
                  {canBook ? "Available" : room.status === "occupied" ? "Occupied" : "Booked"}
                </span>
              </div>
              <p className="text-sm text-[#5A6358] mt-2">{room.view}</p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {room.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-md border border-[#1F2A1E]/10 bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#1F2A1E]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="text-xs text-[#5A6358] mt-4 tabular-nums">
                <strong className="text-[#263B25]">${room.price} / night</strong> · Up to{" "}
                {room.guests} guests
              </div>
              <p className="text-xs text-[#5A6358] mt-2">{room.statusNote}</p>
              {canBook ? (
                <Link
                  href={`/booking/${room.id}${bookingQuery ? `?${bookingQuery}` : ""}`}
                  className="mt-5 inline-flex items-center gap-2 bg-[#263B25] text-white text-sm font-medium px-5 py-3 rounded-full hover:bg-[#1E301D]"
                >
                  Book this room <ArrowRightIcon className="w-4 h-4" />
                </Link>
              ) : (
                <p className="mt-5 text-xs text-[#765A40]">
                  This room can’t be selected right now.
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
