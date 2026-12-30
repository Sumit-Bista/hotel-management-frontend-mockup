import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function Hero() {
  return (
    <section className="relative min-h-[560px] sm:min-h-[660px] lg:min-h-[700px] flex items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85"
        alt="Green Haven tropical eco-resort pool"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#064e3b]/85 via-[#064e3b]/55 to-[#064e3b]/15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 pb-24 sm:py-24">
        <div className="max-w-xl text-white">
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#C8B08A] mb-3">
            GREEN HAVEN RESORT &amp; FARMYARD
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] mb-4">
            Where Nature Slows You Down
          </h1>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-7 max-w-lg">
            Unwind amidst sunlit gardens, calm waters, and our thriving organic farmyard in the peaceful plains of Sarlahi, Terai.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 bg-[#06914e] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-[#04783f]"
            >
              <span>Book Your Stay</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/plan"
              className="inline-flex items-center bg-[#FBF9F4] text-[#12301f] text-sm font-medium px-6 py-3 rounded-full hover:bg-[#F7F4EC]"
            >
              Plan Your Journey
            </Link>
            <Link
              href="/farmyard"
              className="text-xs sm:text-sm text-white/90 underline underline-offset-4 hover:text-[#C8B08A] px-1"
            >
              Explore the Farmyard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
