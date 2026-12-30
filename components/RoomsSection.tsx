import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const rooms = [
  {
    title: "Deluxe Garden Room",
    meta: "Private Veranda · Garden View",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Farm View Suite",
    meta: "King Bed · Pasture Balcony",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Family Suite",
    meta: "Two Bedrooms · Courtyard Access",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
  },
];

export default function RoomsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-4">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
            ROOMS &amp; SUITES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#12301f] leading-tight">
            Rest in Nature&apos;s Comfort
          </h2>
          <p className="text-sm text-[#4f6d58] leading-relaxed">
            Handcrafted timber, breathable linens, and tranquil views overlooking our orchards and farm pastures.
          </p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 bg-[#06914e] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#04783f]"
          >
            <span>View All Rooms</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {rooms.map((r) => (
            <Link key={r.title} href="/rooms" className="group block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#FBF9F4] mb-3.5">
                <img
                  src={r.img}
                  alt={r.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#12301f]">
                    {r.title}
                  </h3>
                  <p className="text-xs text-[#4f6d58] mt-1">{r.meta}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#C8B08A]/35 text-[#12301f] flex items-center justify-center shrink-0 group-hover:bg-[#C8B08A]">
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
