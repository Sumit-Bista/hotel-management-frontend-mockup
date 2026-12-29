import Link from "next/link";
import {
  ArrowRightIcon,
  SunIcon,
  HeartIcon,
  SparklesIcon,
  MapIcon,
} from "@heroicons/react/24/outline";

const farmItems = [
  {
    title: "Free-Range Egg Farm",
    icon: SunIcon,
    img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Animal Interaction",
    icon: HeartIcon,
    img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.pixabay.com%2Fphoto%2F2022%2F09%2F24%2F19%2F00%2Fgoat-7477067_1280.jpg&f=1&nofb=1&ipt=78aaa1d5c4a85d4913eb4868064be712a5c221fae6bbb5779e17f20eb059b3df&ipo=images",

  },
  {
    title: "Organic Garden",
    icon: SparklesIcon,
    img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Guided Farm Tour",
    icon: MapIcon,
    img: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=80",
  },
];

export default function FarmyardSection() {
  return (
    <section className="bg-[#FBF9F4] py-16 lg:py-20 border-y border-[#1F2A1E]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3">
            <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80"
                alt="Free-range chickens on Green Haven farm"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
              THE FARMYARD EXPERIENCE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F2A1E] leading-tight">
              Experience Farm Life
            </h2>
            <p className="text-sm text-[#5A6358] leading-relaxed">
              Gather warm morning eggs, walk through pesticide-free vegetable rows, and meet our gentle farm animals alongside local caretakers.
            </p>
            <Link
              href="/farmyard"
              className="inline-flex items-center gap-2 bg-[#263B25] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E301D]"
            >
              <span>Book a Farm Experience</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {farmItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href="/farmyard" className="group block text-center">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-2.5">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 w-8 h-8 rounded-full bg-[#FBF9F4] text-[#263B25] flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#1F2A1E] leading-snug">
                    {item.title}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
