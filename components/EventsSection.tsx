import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const events = [
  {
    eyebrow: "WEDDINGS",
    title: "Your Dream Celebration in Nature",
    desc: "Lush garden lawns, floral mandaps, and bespoke farm-to-table banquets tailored for intimate or grand weddings.",
    cta: "Plan Your Wedding",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  },
  {
    eyebrow: "CONFERENCE & MEETINGS",
    title: "Productive Gatherings, Naturally",
    desc: "Sunlit meeting halls equipped for leadership retreats, workshops, and serene team offsites away from city noise.",
    cta: "Plan an Event",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
];

export default function EventsSection() {
  return (
    <section className="bg-[#FBF9F4] py-16 lg:py-20 border-y border-[#1F2A1E]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((ev) => (
            <div
              key={ev.eyebrow}
              className="grid grid-cols-1 sm:grid-cols-2 bg-[#F7F4EC] rounded-2xl overflow-hidden border border-[#1F2A1E]/8"
            >
              <div className="aspect-[4/3] sm:aspect-auto sm:h-full">
                <img src={ev.img} alt={ev.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
                    {ev.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#1F2A1E] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A6358] leading-relaxed">
                    {ev.desc}
                  </p>
                </div>
                <div>
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 bg-[#263B25] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E301D]"
                  >
                    <span>{ev.cta}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
