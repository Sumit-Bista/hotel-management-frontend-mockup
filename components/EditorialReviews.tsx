const quotes = [
  {
    num: "01",
    quote:
      "Waking up to birdsong over the organic pastures—with warm farm eggs and fresh garden greens ten steps from the veranda—made us extend our two-night stay to five.",
    author: "Aarav & Meera Shrestha",
    source: "Kathmandu · Family Stay",
  },
  {
    num: "02",
    quote:
      "A rare Terai sanctuary where rural Nepali hospitality meets quiet, thoughtful architecture. Ideal for teams wanting space to think away from the city.",
    author: "Nepal Eco-Travel Journal",
    source: "Editorial Feature · 2026",
  },
  {
    num: "03",
    quote:
      "From the Janakpur airport handoff to evening barbecues beneath the mango trees, every detail felt unhurried and deeply personal.",
    author: "Elena Vance",
    source: "Farm View Suite Guest",
  },
];

export default function EditorialReviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#1F2A1E]/10">
      <div className="mb-10 max-w-xl">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5A6358]">
          GUEST &amp; PRESS NOTES
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1F2A1E]">
          Stories from the Sanctuary
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quotes.map((item) => (
          <article
            key={item.num}
            className="flex flex-col justify-between rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-6 sm:p-7"
          >
            <div>
              <span className="font-serif text-2xl font-medium text-[#C8B08A] tabular-nums">
                {item.num}
              </span>
              <blockquote className="mt-4 text-sm leading-relaxed text-[#1F2A1E]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>
            <footer className="mt-6 border-t border-[#1F2A1E]/10 pt-4">
              <p className="text-sm font-medium text-[#1F2A1E]">{item.author}</p>
              <p className="text-xs text-[#5A6358] mt-0.5">{item.source}</p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
