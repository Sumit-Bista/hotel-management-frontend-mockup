import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/PageHeader";
import ArrivalGuide from "@/components/ArrivalGuide";
import ConciergeCard from "@/components/ConciergeCard";

const pillars = [
  {
    title: "Rooted in Sarlahi",
    desc: "Built in harmony with the fertile Terai plains, partnering directly with local artisans, growers, and guides.",
  },
  {
    title: "Regenerative Farmyard",
    desc: "Our kitchen gardens and free-range pastures supply over 70% of the produce and eggs served daily.",
  },
  {
    title: "Unhurried Hospitality",
    desc: "Designed for deep rest—quiet mornings, birdsong, solar-warmed water, and genuine Nepali warmth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A Sanctuary Built Around the Land"
        desc="Green Haven Resort & Farmyard brings together eco-conscious comfort and living Terai farm culture."
        img="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
              alt="Green Haven grounds"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
              OUR STORY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F2A1E]">
              Where Hospitality Meets Harvest
            </h2>
            <p className="text-sm text-[#5A6358] leading-relaxed">
              Conceived as a peaceful retreat in Sarlahi, Terai, Green Haven invites guests to slow down and experience rural Nepal without sacrificing comfort. Every suite opens toward shaded gardens, tranquil water, or grazing pastures.
            </p>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 bg-[#263B25] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E301D]"
            >
              <span>Explore Stays</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-[#FBF9F4] rounded-2xl p-6 border border-[#1F2A1E]/8 space-y-2">
              <h3 className="font-serif text-xl font-medium text-[#1F2A1E]">{p.title}</h3>
              <p className="text-sm text-[#5A6358] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <ArrivalGuide />

        <div className="max-w-md">
          <ConciergeCard />
        </div>
      </section>
    </>
  );
}
