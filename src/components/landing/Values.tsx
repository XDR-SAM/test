const values = [
  {
    title: "অত্যাধুনিক ফিটনেস সেন্টার",
    desc: "নিজেকে ফিট রাখুন অত্যাধুনিক ফিটনেস সেন্টারে — প্যানোরামিক ভিউ, প্রিমিয়াম সরঞ্জাম।",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
        <path d="M6 4v16M18 4v16M2 9v6M22 9v6M6 12h12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "স্মার্ট পার্কিং (CCTV)",
    desc: "আপনার শখের বাহনের জন্য প্রশস্ত ও সিসিটিভি নিয়ন্ত্রিত স্মার্ট পার্কিং।",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
        <path d="M3 17V11l2-5h14l2 5v6" strokeLinejoin="round"/>
        <path d="M3 17h18v3H3z" strokeLinejoin="round"/>
        <circle cx="7" cy="14" r="1.4" fill="currentColor"/>
        <circle cx="17" cy="14" r="1.4" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: "৩-লেয়ার সিকিউরিটি ২৪/৭",
    desc: "২৪/৭ থ্রি-লেয়ার সিকিউরিটি, কারণ আপনার পরিবারের সুরক্ষা আমাদের অগ্রাধিকার।",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
        <path d="M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Z" strokeLinejoin="round"/>
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export function Values() {
  return (
    <section className="section relative">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-gold">প্রিমিয়াম অ্যামেনিটিজ</p>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
            লাক্সারি লাইফস্টাইলের <span className="text-gold">প্রতিটি অনুভূতি</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1]">শুধু ফিচার নয় — অভিজ্ঞতা।</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <div
              key={i}
              className={`reveal reveal-${i + 1} group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-8 backdrop-blur-md transition-all hover:-translate-y-1 hover:scale-[1.03] hover:border-gold/40 hover:shadow-gold`}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/5 blur-2xl transition-all group-hover:bg-gold/15" />
              <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
                {v.icon}
              </div>
              <h3 className="relative mt-5 font-heading text-xl font-bold tracking-tight text-white">{v.title}</h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-[#CBD5E1]">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
