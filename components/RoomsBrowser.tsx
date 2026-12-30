"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  FunnelIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import RoomGrid from "@/components/RoomGrid";
import { roomCategories, rooms } from "@/lib/rooms";

function dateOffset(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function RoomsBrowser({
  initialCheckIn = "",
  initialCheckOut = "",
}: {
  initialCheckIn?: string;
  initialCheckOut?: string;
}) {
  const [checkIn, setCheckIn] = useState(initialCheckIn || dateOffset(0));
  const [checkOut, setCheckOut] = useState(initialCheckOut || dateOffset(1));
  const [people, setPeople] = useState(2);
  const [isBuffering, setIsBuffering] = useState(false);
  const [applied, setApplied] = useState<{
    checkIn: string;
    checkOut: string;
    people: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleFilter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsBuffering(true);
    timerRef.current = setTimeout(() => {
      setApplied({ checkIn, checkOut, people });
      setIsBuffering(false);
    }, 450);
  }

  const matchingRooms = applied
    ? rooms.filter((room) => room.status === "available" && room.guests >= applied.people)
    : [];

  const categorySuffix = new URLSearchParams({
    ...(checkIn ? { checkIn } : {}),
    ...(checkOut ? { checkOut } : {}),
  }).toString();

  return (
    <div className="space-y-12">
      <form
        onSubmit={handleFilter}
        className="rounded-2xl border border-[#12301f]/10 bg-[#FBF9F4] p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4f6d58]">
              FILTER AVAILABLE ROOMS
            </p>
            <h2 className="font-serif text-xl font-medium text-[#12301f] mt-1">
              Check dates &amp; number of people
            </h2>
          </div>
          {applied && !isBuffering && (
            <button
              type="button"
              onClick={() => setApplied(null)}
              className="text-xs text-[#06914e] underline"
            >
              Clear filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">
            Check-in
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[#12301f]/15 bg-white px-3 py-2.5">
              <CalendarDaysIcon className="h-4 w-4 text-[#4f6d58] shrink-0" />
              <input
                type="date"
                required
                value={checkIn}
                min={dateOffset(0)}
                onChange={(event) => {
                  const nextIn = event.target.value;
                  setCheckIn(nextIn);
                  if (checkOut <= nextIn) {
                    const next = new Date(`${nextIn}T12:00:00`);
                    next.setDate(next.getDate() + 1);
                    setCheckOut(
                      `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-${String(next.getDate()).padStart(2, "0")}`
                    );
                  }
                }}
                className="w-full bg-transparent text-xs sm:text-sm text-[#12301f] outline-none tabular-nums"
              />
            </div>
          </label>

          <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">
            Check-out
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[#12301f]/15 bg-white px-3 py-2.5">
              <CalendarDaysIcon className="h-4 w-4 text-[#4f6d58] shrink-0" />
              <input
                type="date"
                required
                value={checkOut}
                min={checkIn}
                onChange={(event) => setCheckOut(event.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm text-[#12301f] outline-none tabular-nums"
              />
            </div>
          </label>

          <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">
            Number of people
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[#12301f]/15 bg-white px-3 py-2.5">
              <UsersIcon className="h-4 w-4 text-[#4f6d58] shrink-0" />
              <select
                value={people}
                onChange={(event) => setPeople(Number(event.target.value))}
                className="w-full bg-transparent text-xs sm:text-sm text-[#12301f] outline-none tabular-nums"
              >
                {[1, 2, 3, 4, 5].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "Person" : "People"}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <button
            type="submit"
            disabled={isBuffering}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#06914e] px-5 py-3 text-sm font-medium text-white hover:bg-[#04783f] disabled:opacity-70"
          >
            {isBuffering ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <span>Finding rooms…</span>
              </>
            ) : (
              <>
                <FunnelIcon className="h-4 w-4" />
                <span>Filter</span>
              </>
            )}
          </button>
        </div>
      </form>

      {(isBuffering || applied) && (
        <div className="space-y-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
              AVAILABLE ROOMS
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#12301f]">
              {isBuffering ? "Checking available rooms…" : "Rooms matching your stay"}
            </h3>
            {applied && !isBuffering && (
              <p className="mt-1 text-xs sm:text-sm text-[#4f6d58] tabular-nums">
                {applied.checkIn} to {applied.checkOut} · {applied.people}{" "}
                {applied.people === 1 ? "person" : "people"} · {matchingRooms.length} available room
                {matchingRooms.length === 1 ? "" : "s"}
              </p>
            )}
          </div>

          <RoomGrid
            rooms={matchingRooms}
            isBuffering={isBuffering}
            checkIn={applied?.checkIn}
            checkOut={applied?.checkOut}
            emptyMessage="No available rooms accommodate that group size. Try fewer people or plan a custom stay."
          />
        </div>
      )}

      <div>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
              FIND YOUR STAY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-2">
              Browse by room type
            </h2>
          </div>
          <Link href="/plan" className="text-xs sm:text-sm font-medium text-[#06914e] underline">
            Not sure which suite fits? Plan Your Journey →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {roomCategories.map((category) => {
            const count = rooms.filter((room) => room.category === category.slug).length;
            return (
              <Link
                key={category.slug}
                href={`/rooms/${category.slug}${categorySuffix ? `?${categorySuffix}` : ""}`}
                className="group bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#12301f]/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-serif text-2xl font-medium">{category.title}</h3>
                      <p className="text-sm text-[#4f6d58] mt-2 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-[#C8B08A]/35 flex items-center justify-center shrink-0 group-hover:bg-[#C8B08A]">
                      <ArrowRightIcon className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-xs text-[#4f6d58] mt-5">{count} rooms to explore</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
