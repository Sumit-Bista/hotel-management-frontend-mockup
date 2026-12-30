import { MapPinIcon, PhoneIcon, EnvelopeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

export default function TopBar() {
  return (
    <div className="bg-[#06914e] text-white/90 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 truncate">
          <span className="flex items-center gap-1.5">
            <MapPinIcon className="w-3.5 h-3.5 text-[#C8B08A] shrink-0" />
            <span>Sarlahi, Terai, Nepal</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <PhoneIcon className="w-3.5 h-3.5 text-[#C8B08A] shrink-0" />
            <span>+977-977-046-50075</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <EnvelopeIcon className="w-3.5 h-3.5 text-[#C8B08A] shrink-0" />
            <span>greenhaven@nitaplace.com</span>
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-3 text-white/80">
            <a href="#facebook" className="hover:text-white">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5z" />
              </svg>
            </a>
            <a href="#instagram" className="hover:text-white">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>
            <a href="#youtube" className="hover:text-white">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
              </svg>
            </a>
          </div>
          <span className="h-3.5 w-px bg-white/20 hidden sm:block" />
          <button type="button" className="flex items-center gap-1 text-white/90 hover:text-white">
            <GlobeAltIcon className="w-3.5 h-3.5" />
            <span>EN</span>
          </button>
        </div>
      </div>
    </div>
  );
}
