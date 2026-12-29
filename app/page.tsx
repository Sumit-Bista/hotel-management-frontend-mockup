import { Suspense } from "react";
import Hero from "@/components/Hero";
import BookingBar from "@/components/BookingBar";
import HighlightsStrip from "@/components/HighlightsStrip";
import RoomsSection from "@/components/RoomsSection";
import FarmyardSection from "@/components/FarmyardSection";
import DiningSection from "@/components/DiningSection";
import EventsSection from "@/components/EventsSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import SeasonalGuide from "@/components/SeasonalGuide";
import EditorialReviews from "@/components/EditorialReviews";
import QrBanner from "@/components/QrBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-10 h-40 rounded-2xl bg-[#FBF9F4] shadow-lg" />}>
        <BookingBar />
      </Suspense>
      <HighlightsStrip />
      <RoomsSection />
      <FarmyardSection />
      <DiningSection />
      <EventsSection />
      <ExperiencesSection />
      <SeasonalGuide />
      <EditorialReviews />
      <QrBanner />
    </>
  );
}
