"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CalendarDaysIcon, HomeModernIcon } from "@heroicons/react/24/outline";

const roomTypes = ["All Rooms", "Garden Rooms", "Farm View Suites", "Family Stays"];
function dateString(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function BookingBar() {
  const router = useRouter();
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const [checkIn, setCheckIn] = useState(dateString(today));
  const [checkOut, setCheckOut] = useState(dateString(tomorrow));
  const [roomType, setRoomType] = useState("All Rooms");

  function searchRooms(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({ checkIn, checkOut });
    const category = roomType === "Garden Rooms" ? "garden" : roomType === "Farm View Suites" ? "farm-view" : roomType === "Family Stays" ? "family" : "";
    router.push(`/rooms${category ? `/${category}` : ""}?${params.toString()}`);
  }

  return <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-10"><form onSubmit={searchRooms} className="bg-[#FBF9F4] rounded-2xl shadow-lg border border-[#12301f]/8 p-5 sm:p-8"><div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center"><div className="lg:col-span-3"><h2 className="font-serif text-2xl font-medium text-[#12301f]">Book Your Stay</h2><div className="w-12 h-0.5 bg-[#C8B08A] mt-3" /></div><div className="lg:col-span-9 space-y-4"><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 items-end">
    <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">Check-in<div className="mt-1 flex items-center gap-2 bg-white border border-[#12301f]/15 rounded-xl px-3 py-2.5"><CalendarDaysIcon className="w-4 h-4 text-[#4f6d58] shrink-0" /><input type="date" required value={checkIn} min={dateString(today)} onChange={(event) => { const nextCheckIn = event.target.value; setCheckIn(nextCheckIn); if (checkOut <= nextCheckIn) { const nextDay = new Date(`${nextCheckIn}T12:00:00`); nextDay.setDate(nextDay.getDate() + 1); setCheckOut(dateString(nextDay)); } }} className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#12301f]" /></div></label>
    <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">Check-out<div className="mt-1 flex items-center gap-2 bg-white border border-[#12301f]/15 rounded-xl px-3 py-2.5"><CalendarDaysIcon className="w-4 h-4 text-[#4f6d58] shrink-0" /><input type="date" required value={checkOut} min={checkIn} onChange={(event) => setCheckOut(event.target.value)} className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#12301f]" /></div></label>
    <label className="block text-[11px] uppercase tracking-wider text-[#4f6d58]">Room Type<div className="mt-1 flex items-center gap-2 bg-white border border-[#12301f]/15 rounded-xl px-3 py-2.5"><HomeModernIcon className="w-4 h-4 text-[#4f6d58] shrink-0" /><select value={roomType} onChange={(event) => setRoomType(event.target.value)} className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#12301f]">{roomTypes.map((item) => <option key={item}>{item}</option>)}</select></div></label>
    <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[#06914e] text-white text-sm font-medium px-5 py-3 rounded-full hover:bg-[#04783f] whitespace-nowrap"><span>Check Availability</span><ArrowRightIcon className="w-4 h-4" /></button>
  </div><div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#12301f]/10 pt-3 text-xs text-[#4f6d58]"><span>Choose your dates and room type to see rooms currently available to request.</span><Link href="/plan" className="font-medium text-[#06914e] underline">Planning a custom retreat? Plan Your Journey →</Link></div></div></div></form></section>;
}
