import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import RoomInventory from "@/components/RoomInventory";
import { roomCategories, rooms } from "@/lib/rooms";

async function RoomCategoryContent({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  const [{ category }, query] = await Promise.all([params, searchParams]);
  const type = roomCategories.find((item) => item.slug === category);
  if (!type) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="font-serif text-3xl">Room type not found</h1>
        <Link href="/rooms" className="text-[#06914e] underline mt-4 inline-block">
          Back to room types
        </Link>
      </section>
    );
  }
  const categoryRooms = rooms.filter((room) => room.category === category);
  const suffix = new URLSearchParams(
    Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1]))
  ).toString();

  return (
    <>
      <PageHeader eyebrow={type.title} title={`Rooms in ${type.title}`} desc={type.description} img={type.image} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4f6d58]">ROOM AVAILABILITY</p>
            <h2 className="font-serif text-3xl font-medium mt-2">Choose a room</h2>
          </div>
          {query.checkIn && query.checkOut && (
            <p className="text-sm text-[#4f6d58] tabular-nums">{query.checkIn} – {query.checkOut}</p>
          )}
        </div>
        <p className="text-xs text-[#4f6d58] -mt-4 mb-6">
          Availability is shown as a guide. The reservations team will confirm your dates before the booking is final.
        </p>
        <RoomInventory rooms={categoryRooms} checkIn={query.checkIn} checkOut={query.checkOut} />
        <Link href={`/rooms${suffix ? `?${suffix}` : ""}`} className="inline-block mt-9 text-sm text-[#06914e] underline">
          Back to room types
        </Link>
      </section>
    </>
  );
}

export default function RoomCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-sm text-[#4f6d58]">Loading room availability…</div>}>
      <RoomCategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
