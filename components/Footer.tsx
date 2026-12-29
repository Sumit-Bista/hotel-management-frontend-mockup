import Link from "next/link";
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const cols = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Rooms & Suites", href: "/rooms" },
      { label: "The Farmyard", href: "/farmyard" },
      { label: "Dining", href: "/dining" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Events",
    links: [
      { label: "Garden Weddings", href: "/events" },
      { label: "Conferences", href: "/events" },
      { label: "Private Parties", href: "/experiences" },
      { label: "Farm Workshops", href: "/experiences" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "How to Reach Us", href: "/about#arrival" },
      { label: "Plan Your Journey", href: "/plan" },
      { label: "Book a Stay", href: "/rooms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E301D] text-white/85 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/10 text-[#C8B08A] flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c0-6.5 4.5-11 9-12-1 5.5-4.5 9.5-9 12zm0 0c0-5-3-9-7-10 .5 4.5 3 8 7 10z" />
                </svg>
              </div>
              <div>
                <div className="font-serif text-lg font-semibold text-white">Green Haven</div>
                <div className="text-[10px] tracking-[0.14em] uppercase text-white/60">
                  Resort &amp; Farmyard
                </div>
              </div>
            </div>
            <div className="text-[#C8B08A] text-xs tracking-widest">★★★★★</div>
            <p className="text-xs leading-relaxed text-white/65">
              A tranquil eco-resort and working organic farmyard nestled in the lush plains of Sarlahi, Nepal.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-serif text-base text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-serif text-base text-white mb-4">Stay Connected</h4>
            <div className="space-y-2.5 text-xs text-white/70 mb-5">
              <p className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-[#C8B08A] shrink-0" />
                <span>Sarlahi, Terai, Nepal</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-[#C8B08A] shrink-0" />
                <span>+977-977-046-50075</span>
              </p>
              <p className="flex items-center gap-2">
                <EnvelopeIcon className="w-4 h-4 text-[#C8B08A] shrink-0" />
                <span>greenhaven@nitaplace.com</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              {["FB", "IG", "YT"].map((s) => (
                <a
                  key={s}
                  href={`#${s.toLowerCase()}`}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[11px] text-white/80 hover:border-[#C8B08A] hover:text-[#C8B08A]"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 Green Haven Resort &amp; Farmyard. All rights reserved.</p>
          <p>Sarlahi, Terai, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
