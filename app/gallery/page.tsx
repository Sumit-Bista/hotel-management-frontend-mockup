import PageHeader from "@/components/PageHeader";

const photos = [
  { label: "Tropical Resort Pool", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80" },
  { label: "Deluxe Garden Room", img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80" },
  { label: "Free-Range Farmyard", img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=80" },
  { label: "Organic Harvest", img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80" },
  { label: "Farm to Table Dining", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80" },
  { label: "Garden Wedding", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80" },
  { label: "Morning Yoga Deck", img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80" },
  { label: "Sunlit Forest Trails", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80" },
  { label: "The Green Bar", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments Across Green Haven"
        desc="Sunlit suites, morning harvests, garden celebrations, and quiet evenings in Sarlahi."
        img="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((p) => (
            <div key={p.label} className="group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#FBF9F4] mb-2">
                <img src={p.img} alt={p.label} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs font-medium text-[#5A6358]">{p.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
