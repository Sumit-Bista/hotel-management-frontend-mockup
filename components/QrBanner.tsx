import {
  QrCodeIcon,
  CalendarIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

const steps = [
  { icon: QrCodeIcon, label: "1. Scan" },
  { icon: CalendarIcon, label: "2. Choose Stay & Experience" },
  { icon: CheckCircleIcon, label: "3. Confirm & Pay" },
];

export default function QrBanner() {
  return (
    <section className="relative py-16 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
        alt="Scenic Terai landscape"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7F4EC] via-[#F7F4EC]/75 to-[#F7F4EC]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#06914e] text-white rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <div className="bg-[#FBF9F4] text-[#12301f] rounded-2xl p-4 w-44 text-center shadow-md">
              <svg viewBox="0 0 100 100" className="w-28 h-28 mx-auto mb-2.5 text-[#12301f]">
                <rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="14" y="14" width="12" height="12" fill="currentColor" />
                <rect x="66" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="74" y="14" width="12" height="12" fill="currentColor" />
                <rect x="6" y="66" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="14" y="74" width="12" height="12" fill="currentColor" />
                <path
                  d="M44 10h12v12H44zm0 20h8v8h-8zm16 12h12v8H60zM42 46h12v12H42zm24 14h24v8H66zm-22 14h14v20H44zm24 12h18v8H68zM10 46h20v8H10z"
                  fill="currentColor"
                />
              </svg>
              <p className="text-[11px] font-medium text-[#12301f]">
                Scan to Book Your Stay
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5 text-center lg:text-left">
            <h2 className="font-serif text-3xl font-medium">Book Instantly with QR</h2>
            <p className="text-sm text-white/90 leading-relaxed">
              Reserve your suite, farmyard tour, or dining table right from your phone in under a minute.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-3">
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-[#C8B08A] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-white/90 max-w-[110px] leading-snug">
                      {s.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRightIcon className="w-4 h-4 text-[#C8B08A] hidden sm:block shrink-0 -mt-5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
