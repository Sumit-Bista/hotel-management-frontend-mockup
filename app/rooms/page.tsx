import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import InclusionsBreakdown from "@/components/InclusionsBreakdown";
import RoomsBrowser from "@/components/RoomsBrowser";

async function RoomsContent({
  searchParams,
}: {
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  const { checkIn, checkOut } = await searchParams;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <RoomsBrowser initialCheckIn={checkIn} initialCheckOut={checkOut} />
      <InclusionsBreakdown />
    </section>
  );
}

export default function RoomsPage({
  searchParams,
}: {
  searchParams: Promise<{ checkIn?: string; checkOut?: string }>;
}) {
  return (
    <>
      <PageHeader
        eyebrow="Rooms & Suites"
        title="Rest in Nature’s Comfort"
        desc="Choose a stay that suits your visit, then check the rooms and their current availability."
        img="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80"
      />
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-14 text-sm text-[#4f6d58]">Loading rooms…</div>}>
        <RoomsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
