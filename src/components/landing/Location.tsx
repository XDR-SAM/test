const markers = [
  { p: "২ মিনিট", l: "NSU", top: "22%", left: "28%" },
  { p: "৫ মিনিট", l: "Apollo / Evercare", top: "58%", left: "70%" },
  { p: "৭ মিনিট", l: "Jamuna Future Park", top: "38%", left: "58%" },
];

export function Location() {
  return (
    <section className="section relative">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-gold">কনভিনিয়েন্স ম্যাপ</p>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
            সবকিছু যখন <span className="text-gold">আপনার হাতের নাগালে</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1]">বসুন্ধরা আবাসিক এলাকা — ঢাকার সবচেয়ে আকাঙ্ক্ষিত ঠিকানা।</p>
        </div>

        <div className="reveal mt-12 overflow-hidden rounded-3xl border border-gold/20 shadow-gold">
          <div className="relative aspect-video w-full bg-surface">
            <iframe
              title="Bashundhara R/A Map"
              src="https://www.google.com/maps?q=Bashundhara+R/A,Dhaka&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
              style={{ filter: "invert(0.92) hue-rotate(180deg) contrast(0.95) saturate(0.8)" }}
            />

            {/* Floating markers */}
            {markers.map((m) => (
              <div
                key={m.l}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: m.top, left: m.left }}
              >
                <div className="relative">
                  <span className="absolute inset-0 -m-1 animate-ping rounded-full bg-gold/40" />
                  <div className="relative flex items-center gap-2 rounded-full border border-gold/40 bg-background/70 px-3 py-1.5 backdrop-blur-md shadow-gold">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                    <span className="font-heading text-xs font-bold text-white whitespace-nowrap">
                      <span className="text-gold">{m.p}</span> · {m.l}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-8 grid gap-4 sm:grid-cols-3">
          {markers.map((x) => (
            <div key={x.l} className="rounded-xl border border-white/10 bg-surface/60 p-5 text-center backdrop-blur-md">
              <div className="font-heading text-2xl font-bold text-gold">{x.p}</div>
              <div className="mt-1 text-sm text-[#CBD5E1]">{x.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
