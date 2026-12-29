import { CheckIcon, PlusIcon } from "@heroicons/react/24/outline";

const included = [
  "Daily farm-to-table breakfast with free-range eggs",
  "Morning guided organic garden & farmyard walk",
  "Swimming pool, shaded verandas & courtyard access",
  "High-speed Wi-Fi across rooms & common lawns",
  "Filtered drinking water, in-room tea & local coffee",
  "All applicable local & hospitality taxes",
];

const addOns = [
  "Janakpur (JKR) or Simara (SIF) airport transfers",
  "Open-air BBQ dinner & private evening bonfire",
  "Restorative spa appointments & gym pass",
  "Private Garden Pool Cabana reservations",
  "Half-day village cycling & artisan visits",
  "Private meeting hall & celebration catering",
];

export default function InclusionsBreakdown() {
  return (
    <section className="rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
          TRANSPARENT PRICING
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#1F2A1E]">
          What&apos;s Included vs. Optional Add-Ons
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#1F2A1E]/10 bg-white p-5">
          <h3 className="font-serif text-lg font-medium text-[#1F2A1E]">
            Included with every stay
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-[#5A6358]">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon className="h-4 w-4 shrink-0 text-[#263B25] mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#1F2A1E]/10 bg-[#F7F4EC] p-5">
          <h3 className="font-serif text-lg font-medium text-[#1F2A1E]">
            Optional paid &amp; tailored add-ons
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-[#5A6358]">
            {addOns.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <PlusIcon className="h-4 w-4 shrink-0 text-[#765A40] mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
