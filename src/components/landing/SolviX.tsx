export function SolviX() {
  const benefits = [
    {
      icon: "📉",
      title: "বাজেট সাশ্রয় ও রিটার্গেটিং",
      body: "পিক্সেল ও কনভার্সন API ট্র্যাকিংয়ের মাধ্যমে নিখুঁত রিটার্গেটিং নিশ্চিত করে আপনার বিজ্ঞাপনের অপচয় রোধ এবং সর্বোচ্চ ROI বৃদ্ধি।",
    },
    {
      icon: "⚡",
      title: "ফাস্ট স্পিড ও ইউজার এক্সপেরিয়েন্স",
      body: "১ সেকেন্ডের কম সময়ে লোড হয়ে বাউন্স রেট কমায় এবং কনভার্সন বাড়ায়।",
    },
    {
      icon: "📱",
      title: "ফুললি রেসপন্সিভ ডিজাইন",
      body: "মোবাইল, ট্যাবলেট এবং ডেস্কটপ—সব ডিভাইসেই আপনার ব্র্যান্ডের আভিজাত্য ফুটিয়ে তোলে ১০০% নিখুঁতভাবে।",
    },
  ];

  const automations = [
    {
      icon: "🤖",
      title: "স্মার্ট রিপ্লাই",
      body: "কাস্টমার নক দেওয়া মাত্রই AI আপনার হয়ে প্রফেশনাল এবং ইনস্ট্যান্ট রেসপন্স দিবে।",
    },
    {
      icon: "📈",
      title: "লিড কোয়ালিফিকেশন",
      body: "অযোগ্য লিড ফিল্টার করে শুধু সিরিয়াস বায়ারদের তথ্য আপনার কাছে পাঠাবে।",
    },
    {
      icon: "😴",
      title: "২৪/৭ অ্যাসিস্ট্যান্ট",
      body: "আপনি ছুটিতে থাকলেও আপনার অটোমেশন সিস্টেম মিটিং সেটআপ এবং ফলো-আপ চালিয়ে যাবে।",
    },
  ];

  return (
    <>
      {/* Section 1: Design Strategy */}
      <section className="bg-background" style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="container-page">
          <h2 className="reveal text-center font-heading text-3xl font-bold tracking-tight text-gold sm:text-4xl md:text-5xl text-balance">
            কেন আমাদের ল্যান্ডিং পেজ আপনার ব্যবসার জন্য সেরা?
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className={`reveal reveal-${i + 1} rounded-2xl border border-gold/60 p-7 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(250,204,21,0.25)]`}
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="text-4xl text-gold">{b.icon}</div>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-white">
                  {b.title}
                </h3>
                <p className="mt-3 text-[#CBD5E1] leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: AI Automation */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #0F172A 0%, #1E293B 100%)",
          paddingTop: "6rem",
          paddingBottom: "6rem",
        }}
      >
        {/* Glowing aura */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl pulse-gold"
          style={{ background: "radial-gradient(circle, rgba(250,204,21,0.35), transparent 70%)" }}
        />

        <div className="container-page relative">
          <h2 className="reveal text-center font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
            কল্পনা করুন, আপনার অফিস বন্ধ, আপনি ঘুমাচ্ছেন, তবুও আপনার ব্যবসা{" "}
            <span className="text-gold">সচল</span>!
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {automations.map((a, i) => (
              <div
                key={a.title}
                className={`reveal reveal-${i + 1} rounded-2xl border border-gold/50 p-7 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_rgba(250,204,21,0.4)]`}
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div className="text-4xl">{a.icon}</div>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-gold">
                  {a.title}
                </h3>
                <p className="mt-3 text-[#CBD5E1] leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="reveal mt-14 text-center">
            <a
              href="https://wa.me/8801737776235"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full px-8 py-5 font-heading text-lg font-extrabold tracking-tight transition-transform hover:scale-105 animate-pulse sm:text-xl"
              style={{ backgroundColor: "#FACC15", color: "#0F172A" }}
            >
              আপনার ব্যবসার জন্য এমন একটি সিস্টেম তৈরি করতে চান?
            </a>
          </div>
        </div>
      </section>

      {/* Footer Attribution */}
      <section className="bg-background" style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="container-page text-center">
          <p className="mx-auto max-w-3xl text-sm leading-relaxed" style={{ color: "#94A3B8" }}>
            © 2026 Powered by <span className="text-gold font-semibold">SolviX Agency</span> | Experts in Real Estate Growth.
            এটি একটি ডেমো প্রজেক্ট। আমরা আপনার রিয়েল এস্টেট ব্যবসার জন্য এর চেয়েও উন্নত কাস্টম সলিউশন তৈরি করতে সক্ষম।
          </p>
        </div>
      </section>

      {/* Floating Badge bottom-left */}
      <a
        href="https://selim-hossain.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        style={{ background: "rgba(15,23,42,0.7)" }}
      >
        <span className="h-2 w-2 rounded-full bg-gold" />
        Premium Design by <span className="text-gold">SolviX Agency</span>
      </a>
    </>
  );
}
