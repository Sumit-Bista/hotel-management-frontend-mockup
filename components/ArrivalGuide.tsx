import { PaperAirplaneIcon, TruckIcon, MapPinIcon } from "@heroicons/react/24/outline";

const modes = [
  {
    icon: PaperAirplaneIcon,
    mode: "By Air · Janakpur (JKR)",
    duration: "25 min flight + 1 hr drive",
    detail:
      "Daily domestic flights from Kathmandu (TIA) to Janakpur Airport, followed by a smooth 1-hour private resort car transfer across the Terai plains.",
  },
  {
    icon: PaperAirplaneIcon,
    mode: "By Air · Simara (SIF)",
    duration: "20 min flight + 1.5 hr drive",
    detail:
      "Frequent morning and afternoon flights from Kathmandu to Simara, then a scenic 1.5-hour drive east along the Mahendra Highway to Sarlahi.",
  },
  {
    icon: TruckIcon,
    mode: "Overland Drive · Kathmandu",
    duration: "5.5 – 6.5 hrs by SUV",
    detail:
      "A direct overland journey via the BP Highway through Sindhuli or via Narayangadh–Hetauda, arriving straight at our shaded farmyard gate.",
  },
];

export default function ArrivalGuide() {
  return (
    <section id="arrival" className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#4f6d58]">
          HOW TO REACH US
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#12301f]">
          Arriving in Sarlahi, Terai
        </h2>
        <p className="mt-3 text-sm text-[#4f6d58] leading-relaxed">
          Located in Nepal&apos;s lush southern plains (~80m elevation), Green Haven is easily reached year-round by short regional flights or overland highway.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.mode} className="rounded-2xl border border-[#12301f]/10 bg-[#FBF9F4] p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Icon className="h-5 w-5 text-[#06914e]" />
                <span className="text-xs font-medium text-[#4f6d58] tabular-nums">{m.duration}</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-[#12301f]">{m.mode}</h3>
              <p className="text-xs sm:text-sm text-[#4f6d58] leading-relaxed">{m.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#12301f]/10 bg-[#FBF9F4] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPinIcon className="h-5 w-5 text-[#06914e] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#4f6d58] leading-relaxed">
            <strong className="font-medium text-[#12301f]">Local Arrival Briefing:</strong>{" "}
            Our driver meets guests directly at the Janakpur or Simara terminal with chilled botanical water. Pack breathable cottons year-round and a light layer for crisp December–January mornings.
          </div>
        </div>
      </div>
    </section>
  );
}
