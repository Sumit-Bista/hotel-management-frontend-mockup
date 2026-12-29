import Link from "next/link";
import {
  MapPinIcon,
  SunIcon,
  WrenchScrewdriverIcon,
  MusicalNoteIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";

const experiences = [
  {
    title: "Nature Walks",
    icon: MapPinIcon,
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Yoga & Wellness",
    icon: SunIcon,
    img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Farm Workshops",
    icon: WrenchScrewdriverIcon,
    img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Party Area",
    icon: MusicalNoteIcon,
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Village Visits",
    icon: HomeIcon,
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
  },
];

export default function ExperiencesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-3 space-y-3">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
            EXPERIENCES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F2A1E] leading-tight">
            More Ways to Reconnect
          </h2>
          <p className="text-sm text-[#5A6358] leading-relaxed">
            Slow mornings, mindful movement, and authentic Terai hospitality crafted for every age.
          </p>
        </div>

        <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href="/experiences" className="group block">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-2.5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 w-8 h-8 rounded-full bg-[#FBF9F4] text-[#263B25] flex items-center justify-center shadow-sm">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-sm font-medium text-[#1F2A1E]">{item.title}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
