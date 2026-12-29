"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const seasons = [
  {
    id: "autumn",
    name: "Autumn",
    months: "Oct – Nov",
    temp: "18°C – 28°C",
    pace: "Peak season · High demand",
    summary:
      "Crisp golden mornings across the Terai plains, clear Himalayan silhouettes on the northern horizon, and lively post-harvest evenings.",
    highlights: [
      "Dashain, Tihar & Chhath festival atmosphere in Sarlahi",
      "Ideal weather for open-air BBQ nights & village cycling",
      "Harvest-fresh heirloom rice, greens & orchard citrus",
    ],
  },
  {
    id: "winter",
    name: "Winter",
    months: "Dec – Feb",
    temp: "10°C – 22°C",
    pace: "Popular · Cozy evenings",
    summary:
      "Cool, misty mornings over the pastures followed by warm sunlit afternoons—made for bonfires, morning yoga, and slow farm breakfasts.",
    highlights: [
      "Misty sunrise nature walks & warm hearthside dining",
      "Peak winter vegetable beds in our organic garden",
      "Comfortable daytime warmth for family stays & weddings",
    ],
  },
  {
    id: "spring",
    name: "Spring",
    months: "Mar – May",
    temp: "22°C – 34°C",
    pace: "Balanced · Quiet mornings",
    summary:
      "Mango and lychee orchards burst into blossom across the grounds while warm breezes make shaded verandas and the pool especially inviting.",
    highlights: [
      "Orchard blossom walks & morning birdwatching",
      "Fresh seasonal mango & lychee harvests late spring",
      "Poolside relaxation & botanical coolers at The Green Bar",
    ],
  },
  {
    id: "monsoon",
    name: "Monsoon",
    months: "Jun – Sep",
    temp: "25°C – 32°C",
    pace: "Quiet season · Best availability",
    summary:
      "Emerald rice paddies surround the resort in dramatic rain-washed calm—ideal for writers, wellness retreats, and unhurried restorative stays.",
    highlights: [
      "Lush green pastures & dramatic evening rainstorms",
      "Hands-on paddy planting & kitchen-garden workshops",
      "Unhurried spa, indoor dining & quiet weekday rates",
    ],
  },
] as const;

export default function SeasonalGuide() {
  const [activeId, setActiveId] = useState<(typeof seasons)[number]["id"]>("autumn");
  const current = seasons.find((s) => s.id === activeId)!;

  return (
    <section className="border-y border-[#1F2A1E]/10 bg-[#FBF9F4] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
              WHEN TO VISIT
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F2A1E] leading-tight">
              Sarlahi Through the Seasons
            </h2>
            <p className="text-sm text-[#5A6358] leading-relaxed">
              Every season shapes our farmyard harvest, outdoor dining, and the rhythm of the Terai plains.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {seasons.map((season) => {
                const selected = season.id === activeId;
                return (
                  <button
                    key={season.id}
                    type="button"
                    onClick={() => setActiveId(season.id)}
                    className={`rounded-xl border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#263B25] bg-[#263B25] text-white"
                        : "border-[#1F2A1E]/12 bg-[#F7F4EC] text-[#1F2A1E] hover:border-[#263B25]/40"
                    }`}
                  >
                    <span className="block font-serif text-base font-medium">{season.name}</span>
                    <span
                      className={`mt-0.5 block text-[11px] tabular-nums ${
                        selected ? "text-white/80" : "text-[#5A6358]"
                      }`}
                    >
                      {season.months}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#1F2A1E]/10 bg-[#F7F4EC] p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1F2A1E]/10 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#1F2A1E]">
                    {current.name} <span className="text-base font-normal text-[#5A6358]">· {current.months}</span>
                  </h3>
                  <p className="mt-1 text-xs text-[#5A6358]">{current.pace}</p>
                </div>
                <span className="rounded-full border border-[#1F2A1E]/15 bg-[#FBF9F4] px-3.5 py-1 text-xs font-medium text-[#1F2A1E] tabular-nums">
                  {current.temp}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5A6358]">{current.summary}</p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#1F2A1E]/10 pt-4 text-xs text-[#1F2A1E]">
                {current.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B25] px-5 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-[#1E301D]"
                >
                  <span>Check {current.name} Availability</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <Link href="/plan" className="text-xs sm:text-sm text-[#263B25] underline">
                  Ask about seasonal dates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
