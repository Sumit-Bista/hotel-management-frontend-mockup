import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";
import ConciergeCard from "@/components/ConciergeCard";
import InclusionsBreakdown from "@/components/InclusionsBreakdown";
import { getRoom } from "@/lib/rooms";

async function BookingContent({
  params,
  searchParams,
}: {
  params: Promise<{ roomId: string }>;
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  const [{ roomId }, query] = await Promise.all([params, searchParams]);
  const room = getRoom(roomId);
  if (!room) notFound();
  if (room.status !== "available") {
    return (
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="font-serif text-3xl">This room is no longer available</h1>
        <Link href="/rooms" className="inline-block mt-5 text-[#06914e] underline">
          Choose another room
        </Link>
      </section>
    );
  }
  return (
    <>
      <PageHeader
        eyebrow="Your stay"
        title="Request your booking"
        desc="Share a few details and complete pre-arrival check-in with our host."
        img={room.image}
      />
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[#12301f]/10 bg-[#FBF9F4]">
              <div className="aspect-[4/3]">
                <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#4f6d58]">SELECTED ROOM</p>
                <h2 className="mt-2 font-serif text-2xl font-medium">{room.name}</h2>
                <p className="mt-2 text-sm text-[#4f6d58]">{room.view} · Up to {room.guests} guests</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md border border-[#12301f]/10 bg-white px-2.5 py-1 text-xs font-medium text-[#12301f]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <p className="mt-4 font-medium text-[#06914e] tabular-nums">
                  ${room.price} <span className="text-xs font-normal text-[#4f6d58]">/ night</span>
                </p>
              </div>
            </div>

            <ConciergeCard compact />
          </div>

          <BookingForm
            room={room}
            initialCheckIn={query.checkIn ?? ""}
            initialCheckOut={query.checkOut ?? ""}
          />
        </div>

        <InclusionsBreakdown />
      </section>
    </>
  );
}

export default function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ roomId: string }>;
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-20 text-sm text-[#4f6d58]">Loading booking form…</div>}>
      <BookingContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
