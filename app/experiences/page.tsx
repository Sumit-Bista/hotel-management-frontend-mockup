import {
  MapPinIcon,
  SunIcon,
  WrenchScrewdriverIcon,
  MusicalNoteIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import PageHeader from "@/components/PageHeader";

const items = [
  {
    title: "Nature Walks",
    desc: "Guided sunrise and golden-hour walks along shaded woodland trails and lotus ponds.",
    icon: MapPinIcon,
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Yoga & Wellness",
    desc: "Open-air morning breathwork and restorative yoga on our riverside timber deck.",
    icon: SunIcon,
    img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Farm Workshops",
    desc: "Hands-on sessions in organic kitchen gardening, natural composting, and herbal infusions.",
    icon: WrenchScrewdriverIcon,
    img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Party Area",
    desc: "Lantern-lit lawn and acoustic stage for milestone birthdays, reunions, and private evenings.",
    icon: MusicalNoteIcon,
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Village Visits",
    desc: "Gentle cycling or walking tours through neighboring Sarlahi communities and craft workshops.",
    icon: HomeIcon,
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Experiences"
        title="More Ways to Reconnect"
        desc="Curated outdoor wellness, hands-on farm workshops, and cultural journeys across Sarlahi."
        img="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#12301f]/8">
                <div className="relative aspect-[4/3]">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-[#FBF9F4] text-[#06914e] flex items-center justify-center shadow">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <h2 className="font-serif text-2xl font-medium text-[#12301f]">{item.title}</h2>
                  <p className="text-sm text-[#4f6d58] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
