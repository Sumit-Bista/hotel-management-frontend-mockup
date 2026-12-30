import { PhoneIcon, EnvelopeIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

export default function ConciergeCard({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="rounded-2xl border border-[#12301f]/10 bg-[#FBF9F4] p-5 sm:p-6">
      <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
        YOUR HOST &amp; CONCIERGE
      </p>
      <div className="mt-4 flex items-center gap-3.5">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80"
          alt="Suman Adhikari, Guest Relations Host"
          className="h-12 w-12 shrink-0 rounded-full object-cover border border-[#12301f]/15"
        />
        <div className="min-w-0">
          <h3 className="font-serif text-lg font-medium text-[#12301f] leading-tight">
            Suman Adhikari
          </h3>
          <p className="text-xs text-[#4f6d58] mt-0.5">
            Guest Relations &amp; Farmyard Host · Sarlahi
          </p>
        </div>
      </div>

      {!compact && (
        <p className="mt-3.5 text-xs leading-relaxed text-[#4f6d58]">
          Need help coordinating airport pickups from Janakpur or Simara, dietary preferences, or group rooms? Speak with Suman directly.
        </p>
      )}

      <div className="mt-4 space-y-2 border-t border-[#12301f]/10 pt-3.5 text-xs text-[#12301f]">
        <a href="tel:+97704650075" className="flex items-center gap-2 hover:text-[#06914e]">
          <PhoneIcon className="h-4 w-4 shrink-0 text-[#4f6d58]" />
          <span className="tabular-nums">+977-046-50075</span>
        </a>
        <a href="https://wa.me/9779800000075" className="flex items-center gap-2 hover:text-[#06914e]">
          <ChatBubbleLeftRightIcon className="h-4 w-4 shrink-0 text-[#4f6d58]" />
          <span>WhatsApp · Daily 7:00 AM – 9:00 PM NPT</span>
        </a>
        <a href="mailto:greenhaven@nitaplace.com" className="flex items-center gap-2 hover:text-[#06914e]">
          <EnvelopeIcon className="h-4 w-4 shrink-0 text-[#4f6d58]" />
          <span className="truncate">greenhaven@nitaplace.com</span>
        </a>
      </div>
    </aside>
  );
}
