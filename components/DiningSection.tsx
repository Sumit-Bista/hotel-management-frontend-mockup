import Link from "next/link";
import {
  ArrowRightIcon,
  SparklesIcon,
  FireIcon,
  BeakerIcon,
} from "@heroicons/react/24/outline";

const dining = [
  {
    title: "Farm to Table Dining",
    desc: "Seasonal Terai dishes harvested steps from our kitchen.",
    icon: SparklesIcon,
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Barbecue & Grill",
    desc: "Open-flame evenings under starlit garden canopies.",
    icon: FireIcon,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "The Green Bar",
    desc: "Botanical infusions, cold-pressed juices, and evening pours.",
    icon: BeakerIcon,
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function DiningSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dining.map((d) => {
          const Icon = d.icon;
          return (
            <Link
              key={d.title}
              href="/dining"
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden block"
            >
              <img src={d.img} alt={d.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#064e3b]/90 via-[#064e3b]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-3 sm:gap-4 text-white">
                <div className="min-w-0">
                  <Icon className="w-5 h-5 text-[#C8B08A] mb-1.5 sm:mb-2" />
                  <h3 className="font-serif text-xl sm:text-2xl font-medium">{d.title}</h3>
                  <p className="text-xs text-white/80 mt-1">{d.desc}</p>
                </div>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FBF9F4] text-[#12301f] flex items-center justify-center shrink-0 group-hover:bg-[#C8B08A]">
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
