import Link from "next/link";
import { ArrowRightIcon, SunIcon, HeartIcon, SparklesIcon, MapIcon } from "@heroicons/react/24/outline";
import PageHeader from "@/components/PageHeader";

const items = [
  {
    title: "Free-Range Egg Farm",
    desc: "Visit our sunlit coops each morning and collect fresh, pasture-raised eggs with our farmkeepers.",
    icon: SunIcon,
    img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Animal Interaction",
    desc: "Feed gentle goats, ducks, and heritage hens in open, calm paddocks welcoming for families.",
    icon: HeartIcon,
    img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.pixabay.com%2Fphoto%2F2022%2F09%2F24%2F19%2F00%2Fgoat-7477067_1280.jpg&f=1&nofb=1&ipt=78aaa1d5c4a85d4913eb4868064be712a5c221fae6bbb5779e17f20eb059b3df&ipo=images",
  },
  {
    title: "Organic Garden",
    desc: "Stroll along raised beds of seasonal greens, herbs, and heirloom Terai produce grown naturally.",
    icon: SparklesIcon,
    img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Guided Farm Tour",
    desc: "Learn composting, rainwater harvesting, and regenerative soil care on a 60-minute morning walk.",
    icon: MapIcon,
    img: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=80",
  },
];

export default function FarmyardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Farmyard"
        title="The Farmyard Experience"
        desc="Reconnect with food, soil, and gentle animals at our working organic farm in Sarlahi."
        img="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-[#FBF9F4] rounded-2xl overflow-hidden border border-[#12301f]/8">
                <div className="relative aspect-[16/10]">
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

        <div className="mt-12 text-center">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 bg-[#06914e] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-[#04783f]"
          >
            <span>Pair With a Resort Stay</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
