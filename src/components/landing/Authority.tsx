import selimImg from "@/assets/selim.jpg";

export function Authority() {
  return (
    <section className="section relative">
      <div className="container-page max-w-5xl">
        <div className="reveal flex flex-col items-center gap-8 rounded-3xl border border-white/5 bg-surface p-7 sm:p-12 md:flex-row md:gap-12">
          <div className="relative shrink-0">
            <div className="absolute -inset-2 rounded-full bg-gold/30 blur-xl" />
            <div className="relative h-40 w-40 overflow-hidden rounded-full ring-2 ring-gold sm:h-48 sm:w-48" style={{ borderColor: "#FACC15" }}>
              <img
                src={selimImg}
                alt="মো. সেলিম হোসেন"
                loading="eager"
                decoding="async"
                width={300}
                height={300}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <p className="mb-2 font-heading text-sm font-semibold uppercase tracking-widest text-gold">মিট দ্য এক্সপার্ট</p>
            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">মো. সেলিম হোসেন</h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">সেলিম মার্কেটার • সিনিয়র রিয়েল এস্টেট কনসালটেন্ট</p>

            <p className="mt-5 text-[15px] leading-relaxed text-white/90 italic">
              "আমি গত ৫ বছর ধরে রিয়েল এস্টেট মার্কেটে বিশ্বস্ততার সাথে সেবা দিচ্ছি। আপনার সঠিক বিনিয়োগ নিশ্চিত করাই আমার দায়িত্ব।"
            </p>

            <a
              href="https://calendly.com/selimmarketer/30-minute-automation-strategy-blueprint"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg gradient-gold px-6 py-3 font-heading font-bold text-[#0F172A] shadow-gold transition-transform hover:scale-105"
            >
              মিটিং বুক করুন
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
