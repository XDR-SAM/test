export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-surface">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container-page section max-w-5xl text-center">
        <div className="reveal mx-auto inline-flex items-center gap-2 rounded-full border border-red-500/50 bg-red-500/10 px-5 py-2 text-sm font-bold text-red-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          বসুন্ধরার এই ব্লকে মাত্র ৩টি এক্সক্লুসিভ ইউনিট অবশিষ্ট
        </div>

        <h3 className="reveal mt-7 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
          আপনার <span className="text-gold">রাজকীয় যাত্রা</span> শুরু হোক আজই
        </h3>

        <p className="reveal mx-auto mt-4 max-w-xl text-[#CBD5E1]">
          দেরি করলে সুযোগ হারাবেন। এখনই কথা বলুন আমাদের বিশেষজ্ঞের সাথে।
        </p>

        <a
          href="tel:+8801737776235"
          className="reveal mt-8 inline-flex items-center gap-3 rounded-full gradient-gold px-8 py-4 font-heading text-2xl font-bold text-[#0F172A] shadow-gold transition-transform hover:scale-105 pulse-gold sm:text-3xl"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-7 w-7"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round"/></svg>
          এখনই কল করুন
        </a>

        <div className="reveal mt-4 font-heading text-xl font-bold text-white">+880 1737 776235</div>

        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/8801737776235"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-heading font-bold text-white transition-transform hover:scale-105"
          >
            WhatsApp এ চ্যাট করুন
          </a>
          <a
            href="https://calendly.com/selimmarketer/30-minute-automation-strategy-blueprint"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gold/50 px-5 py-3 font-heading font-bold text-gold backdrop-blur-md hover:bg-gold/10"
          >
            মিটিং বুক করুন
          </a>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#CBD5E1]">
          © {new Date().getFullYear()} বসুন্ধরা লাক্সারি অ্যাপার্টমেন্টস • সর্বস্বত্ব সংরক্ষিত
        </div>
      </div>
    </footer>
  );
}
