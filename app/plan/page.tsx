import PageHeader from "@/components/PageHeader";
import TripInquiryForm from "@/components/TripInquiryForm";
import ConciergeCard from "@/components/ConciergeCard";
import InclusionsBreakdown from "@/components/InclusionsBreakdown";

export default function PlanJourneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Plan Your Journey"
        title="Tailored Stays in Sarlahi"
        desc="Whether you are planning a quiet family farmyard weekend, a wellness escape, or a team gathering, our host will shape the stay around your dates."
        img="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          <TripInquiryForm />
          <div className="space-y-6 lg:sticky lg:top-24">
            <ConciergeCard />
            <div className="rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-5 sm:p-6 space-y-2.5">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
                HOW IT WORKS
              </p>
              <ol className="space-y-2 text-xs sm:text-sm text-[#5A6358] list-decimal list-inside leading-relaxed">
                <li>Share your preferred season, stay focus, and contact method.</li>
                <li>Receive room suggestions and Janakpur/Simara transfer timings within 24 hours.</li>
                <li>Confirm your room and complete pre-arrival check-in when ready.</li>
              </ol>
            </div>
          </div>
        </div>

        <InclusionsBreakdown />
      </section>
    </>
  );
}
