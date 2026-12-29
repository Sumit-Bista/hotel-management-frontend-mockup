import {
  HomeModernIcon,
  SparklesIcon,
  SunIcon,
  HeartIcon,
  CalendarIcon,
  GlobeAsiaAustraliaIcon,
} from "@heroicons/react/24/outline";

const items = [
  { icon: HomeModernIcon, label: "Luxury Accommodations" },
  { icon: SparklesIcon, label: "Farm-to-Table Dining" },
  { icon: SunIcon, label: "Free-Range Egg Farm" },
  { icon: HeartIcon, label: "Wellness & Relaxation" },
  { icon: CalendarIcon, label: "Events & Celebrations" },
  { icon: GlobeAsiaAustraliaIcon, label: "Sustainable & Eco-Friendly" },
];

export default function HighlightsStrip() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-[#1F2A1E]/10">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex flex-col items-center gap-2.5">
              <div className="w-11 h-11 rounded-full bg-[#FBF9F4] border border-[#1F2A1E]/10 flex items-center justify-center text-[#263B25]">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1F2A1E] leading-snug">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
