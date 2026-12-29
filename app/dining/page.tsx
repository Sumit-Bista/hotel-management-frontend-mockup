import { SparklesIcon, FireIcon, BeakerIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/PageHeader";

const venues = [
  {
    title: "Farm to Table Dining",
    hours: "Breakfast, Lunch & Dinner · 7:00 AM – 10:00 PM",
    desc: "Wholesome Terai thalis, wood-fired flatbreads, and seasonal dishes prepared with morning-harvested produce and free-range eggs.",
    icon: SparklesIcon,
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Barbecue & Grill",
    hours: "Evenings · 6:00 PM – 10:30 PM",
    desc: "Charcoal-grilled skewers, roasted farm vegetables, and slow-smoked specialties served in our open-air garden courtyard.",
    icon: FireIcon,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "The Green Bar",
    hours: "All Day & Late Evening · 11:00 AM – 11:00 PM",
    desc: "Garden-picked botanical mocktails, cold-pressed orchard juices, local teas, and crafted evening pours.",
    icon: BeakerIcon,
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function DiningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dining"
        title="Harvested Steps From Your Table"
        desc="Every plate celebrates seasonal Terai flavors, organic farm harvests, and unhurried hospitality."
        img="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        {venues.map((v) => {
          const Icon = v.icon;
          return (
            <div
              key={v.title}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#1F2A1E]/8"
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[260px]">
                <img src={v.img} alt={v.title} className="w-full h-full object-cover" />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
                <Icon className="w-6 h-6 text-[#C8B08A]" />
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1F2A1E]">{v.title}</h2>
                <p className="text-xs uppercase tracking-wider text-[#5A6358]">{v.hours}</p>
                <p className="text-sm text-[#5A6358] leading-relaxed max-w-xl">{v.desc}</p>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
