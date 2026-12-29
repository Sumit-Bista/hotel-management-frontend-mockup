"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/farmyard", label: "Farmyard" },
  { href: "/dining", label: "Dining" },
  { href: "/events", label: "Events" },
  { href: "/experiences", label: "Experiences" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#FBF9F4] border-b border-[#1F2A1E]/10 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#263B25] text-[#C8B08A] flex items-center justify-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c0-6.5 4.5-11 9-12-1 5.5-4.5 9.5-9 12zm0 0c0-5-3-9-7-10 .5 4.5 3 8 7 10z" />
            </svg>
          </div>
          <div>
            <div className="font-serif text-base sm:text-lg leading-none font-semibold text-[#1F2A1E]">
              Green Haven
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-[#5A6358]">
                Resort &amp; Farmyard
              </span>
              <span className="hidden sm:flex text-[#C8B08A] text-[10px] leading-none">★★★★★</span>
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-[#1F2A1E]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#263B25] text-[#1F2A1E]/85">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#263B25] text-white text-xs sm:text-sm font-medium px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full hover:bg-[#1E301D] whitespace-nowrap"
          >
            <span>Book Your Stay</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#1F2A1E]/15 text-[#1F2A1E]"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-[#1F2A1E]/10 bg-[#FBF9F4] px-4 py-4">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[#1F2A1E]/90 hover:bg-[#F7F4EC] hover:text-[#263B25]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
