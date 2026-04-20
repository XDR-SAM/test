import familyImg from "@/assets/family-heritage.jpg";

export function Heritage() {
  return (
    <section className="section relative">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative overflow-hidden rounded-3xl border border-gold/20 shadow-gold">
            <img
              src={familyImg}
              alt="সুখী পরিবার — বসুন্ধরা লাক্সারি অ্যাপার্টমেন্টের লিভিং রুমে"
              loading="eager"
              decoding="async"
              width={1600}
              height={1100}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          </div>

          <div className="reveal">
            <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-gold">পরিবার ও ঐতিহ্য</p>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
              এখানে প্রতিটি মুহূর্ত <span className="text-gold">একটি গল্প</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#E2E8F0] text-balance">
              আপনার সন্তানের নিরাপদ শৈশব আর আপনার প্রশান্তিময় অবসর — এখানে প্রতিটি মুহূর্ত একটি গল্প।
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { t: "শিশুদের নিরাপদ প্লে এরিয়া", d: "নিবেদিত সুরক্ষিত খেলার জায়গা।" },
                { t: "পরিবারের জন্য কমিউনিটি", d: "ভদ্র, সংস্কৃতিবান প্রতিবেশী।" },
              ].map((x) => (
                <div key={x.t} className="rounded-xl border border-white/10 bg-surface/60 p-5 backdrop-blur-md">
                  <div className="font-heading font-bold text-white">{x.t}</div>
                  <div className="mt-1 text-sm text-[#CBD5E1]">{x.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
