import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  desc,
  img,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  img: string;
}) {
  return (
    <section className="relative min-h-[16rem] sm:min-h-[20rem] py-12 flex items-center overflow-hidden">
      <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#064e3b]/85 via-[#064e3b]/60 to-[#064e3b]/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
        <div className="text-xs tracking-[0.2em] uppercase text-[#C8B08A] mb-2">
          <Link href="/" className="hover:underline">Home</Link> / {eyebrow}
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium mb-3">{title}</h1>
        <p className="text-sm sm:text-base text-white/85 max-w-xl">{desc}</p>
      </div>
    </section>
  );
}
