import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/PageHeader";

const spaces = [
  {
    eyebrow: "WEDDINGS",
    title: "Your Dream Celebration in Nature",
    meta: "Up to 350 Guests · Garden Lawns & Floral Pavilion",
    desc: "Exchange vows surrounded by manicured orchards, warm lantern lighting, and bespoke farm-to-table wedding feasts crafted by our culinary team.",
    cta: "Plan Your Wedding",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
  },
  {
    eyebrow: "CONFERENCE & MEETINGS",
    title: "Productive Gatherings, Naturally",
    meta: "20–120 Guests · AV Equipped Hall & Breakout Lawns",
    desc: "Host executive retreats, workshops, and seminars in sunlit spaces paired with organic coffee breaks and serene team activities.",
    cta: "Plan an Event",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Weddings & Conferences"
        desc="Memorable outdoor celebrations and restorative corporate retreats set in tranquil greenery."
        img="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {spaces.map((s) => (
            <div key={s.eyebrow} className="bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#12301f]/8">
              <div className="aspect-[16/10]">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
                  {s.eyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#12301f]">{s.title}</h2>
                <p className="text-xs font-medium text-[#06914e]">{s.meta}</p>
                <p className="text-sm text-[#4f6d58] leading-relaxed">{s.desc}</p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#06914e] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#04783f]"
                >
                  <span>{s.cta}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
