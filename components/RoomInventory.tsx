"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDaysIcon, FunnelIcon, UsersIcon } from "@heroicons/react/24/outline";
import RoomGrid from "@/components/RoomGrid";
import type { Room } from "@/lib/rooms";

function dateOffset(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function RoomInventory({
  rooms,
  checkIn: initialCheckIn,
  checkOut: initialCheckOut,
}: {
  rooms: Room[];
  checkIn?: string;
  checkOut?: string;
}) {
  const [checkIn, setCheckIn] = useState(initialCheckIn || dateOffset(0));
  const [checkOut, setCheckOut] = useState(initialCheckOut || dateOffset(1));
  const [people, setPeople] = useState(1);
  const [availability, setAvailability] = useState<"all" | "available">("available");
  const [applied, setApplied] = useState<{
    checkIn: string;
    checkOut: string;
    people: number;
    availability: "all" | "available";
  } | null>(null);
  const [isBuffering, setIsBuffering] = useState(false);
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
      setApplied({ checkIn, checkOut, people, availability });
      setIsBuffering(false);
    }, 450);
  }

  const visibleRooms = applied
    ? rooms.filter(
        (room) =>
          room.guests >= applied.people &&
          (applied.availability === "all" || room.status === "available")
      )
    : rooms;

  return (
    <>
      <form
        onSubmit={handleFilter}
        className="mb-7 rounded-2xl bg-[#FBF9F4] border border-[#12301f]/10 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4f6d58]">
              REFINE YOUR SEARCH
            </p>
            <h3 className="font-serif text-xl font-medium mt-1">
              Find a room for your stay
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#4f6d58] tabular-nums">
            <span>
              {isBuffering
                ? "Checking rooms…"
                : `${visibleRooms.length} room${visibleRooms.length === 1 ? "" : "s"} match`}
            </span>
            {applied && !isBuffering && (
              <button
                type="button"
                onClick={() => setApplied(null)}
                className="text-[#06914e] underline"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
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

          <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">
            Availability
            <select
              value={availability}
              onChange={(event) => setAvailability(event.target.value as "all" | "available")}
              className="mt-1.5 w-full rounded-xl border border-[#12301f]/15 bg-white px-3 py-2.5 text-sm normal-case tracking-normal text-[#12301f]"
            >
              <option value="available">Available rooms only</option>
              <option value="all">Show all rooms</option>
            </select>
          </label>

          <button
            type="submit"
            disabled={isBuffering}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#06914e] px-5 py-3 text-sm font-medium text-white hover:bg-[#04783f] disabled:opacity-70"
          >
            {isBuffering ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <span>Filtering…</span>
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

      <RoomGrid
        rooms={visibleRooms}
        isBuffering={isBuffering}
        checkIn={applied?.checkIn ?? initialCheckIn}
        checkOut={applied?.checkOut ?? initialCheckOut}
        emptyMessage="Try fewer people, different dates, or show all rooms."
      />
    </>
  );
}
