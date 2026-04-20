import heroImg from "@/assets/hero-building.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <img
        src={heroImg}
        alt="বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট — গোল্ডেন আওয়ার"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Cinematic golden-hour grading */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-black/55 to-background" />
      <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-transparent to-amber-500/10" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-5 py-32 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/30 px-4 py-1.5 text-xs font-medium text-gold backdrop-blur-md animate-float-in">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          বসুন্ধরা আবাসিক এলাকা • এক্সক্লুসিভ প্রজেক্ট
        </span>

        <h1 className="font-heading text-3xl font-bold leading-[1.2] tracking-tight text-white text-balance sm:text-5xl md:text-6xl animate-float-in" style={{ animationDelay: '0.1s' }}>
          বসুন্ধরার বুকে আপনার <span className="text-gold">সাফল্যের প্রতিচ্ছবি</span> — রাজকীয় জীবনধারা এবার আপনার হাতের মুঠোয়!
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg animate-float-in" style={{ animationDelay: '0.25s' }}>
          এটি কেবল একটি অ্যাপার্টমেন্ট নয়; এটি আপনার আভিজাত্য এবং পরিবারের আজীবনের নিরাপত্তার এক নিশ্চিত প্রতিশ্রুতি।
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row animate-float-in" style={{ animationDelay: '0.4s' }}>
          <a
            href="https://calendly.com/selimmarketer/30-minute-automation-strategy-blueprint"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg gradient-gold px-7 py-3.5 font-heading text-base font-bold text-[#0F172A] shadow-gold transition-transform hover:scale-[1.03] sm:w-auto"
          >
            ভার্চুয়াল ট্যুর দেখুন
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a
            href="https://wa.me/8801737776235"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white/80 bg-white/5 px-7 py-3.5 font-heading text-base font-bold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0F172A] sm:w-auto"
          >
            হোয়াটসঅ্যাপে বিস্তারিত জানুন
          </a>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#CBD5E1] animate-float-in" style={{ animationDelay: '0.55s' }}>
          <div className="flex items-center gap-2"><span className="text-gold text-lg">★</span> ৫০০+ সন্তুষ্ট পরিবার</div>
          <div className="flex items-center gap-2"><span className="text-gold text-lg">✓</span> RAJUK অনুমোদিত</div>
          <div className="flex items-center gap-2"><span className="text-gold text-lg">⌂</span> রেডি টু মুভ</div>
        </div>
      </div>
    </section>
  );
}
