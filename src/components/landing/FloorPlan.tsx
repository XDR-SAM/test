import floorImg from "@/assets/floor-plan.jpg";

export function FloorPlan() {
  return (
    <section className="section relative">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-gold">৩ডি ফ্লোর প্ল্যান</p>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
            এক নজরে আপনার <span className="text-gold">আগামীর আবাসস্থল</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1]">প্রতিটি কোণা পরিকল্পনা করা হয়েছে আপনার জীবনযাত্রার আরাম ও সৌন্দর্যের কথা মাথায় রেখে।</p>
        </div>

        <div className="reveal mt-12 group relative mx-auto overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-md shadow-gold sm:p-3">
          <div className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(250,204,21,0.18)]" />
          <div className="overflow-hidden rounded-2xl">
            <img
              src={floorImg}
              alt="৩ডি ফ্লোর প্ল্যান"
              loading="eager"
              decoding="async"
              width={1600}
              height={1024}
              className="h-auto w-full transform transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>

          {/* Glassmorphism details */}
          <div className="grid gap-3 p-4 sm:grid-cols-4 sm:gap-4">
            {[
              { l: "সাইজ", v: "১৮৫০ sqft" },
              { l: "বেডরুম", v: "৩টি" },
              { l: "বাথরুম", v: "৩টি" },
              { l: "পার্কিং", v: "ডেডিকেটেড" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-md">
                <div className="text-xs uppercase tracking-wider text-[#CBD5E1]">{s.l}</div>
                <div className="mt-1 font-heading text-lg font-bold text-gold">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
