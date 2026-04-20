import { useState } from "react";

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", visit: "আজ" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const msg = `নাম: ${form.name}%0Aনম্বর: ${form.phone}%0Aভিজিট: ${form.visit}%0Aআমি বসুন্ধরা প্রজেক্টের ব্রোশিওর চাই।`;
    setSubmitted(true);
    setTimeout(() => {
      window.open(`https://wa.me/8801737776235?text=${msg}`, "_blank");
    }, 600);
  };

  return (
    <section id="inquiry" className="section relative">
      <div className="absolute inset-x-0 top-1/2 -z-10 mx-auto h-[400px] w-[80%] max-w-3xl -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal mx-auto overflow-hidden rounded-3xl border border-white/15 border-t-4 border-t-gold bg-surface/40 p-7 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
          <div className="text-center">
            <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-gold">ফ্রি ব্রোশিওর</p>
            <h2 className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl text-balance">
              আজই বুক করুন আপনার <span className="text-gold">ভিজিট</span>
            </h2>
          </div>

          {submitted ? (
            <div className="mt-8 rounded-xl bg-gold/10 p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-[#0F172A]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-6 w-6"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <p className="font-heading font-bold text-white">ধন্যবাদ! WhatsApp এ পাঠানো হচ্ছে...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#CBD5E1]">আপনার নাম</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="পুরো নাম লিখুন"
                  className="w-full rounded-lg border border-white/10 bg-background/60 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#CBD5E1]">আপনার WhatsApp নম্বর</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+880 1XXX XXXXXX"
                  className="w-full rounded-lg border border-white/10 bg-background/60 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#CBD5E1]">আপনি কবে প্রজেক্টটি ভিজিট করতে চান?</label>
                <select
                  value={form.visit}
                  onChange={(e) => setForm({ ...form, visit: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-background/60 px-4 py-3 text-white outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option>আজ</option>
                  <option>কাল</option>
                  <option>আগামী শুক্রবার</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl gradient-gold px-6 py-4 font-heading text-lg font-bold text-[#0F172A] shadow-gold transition-transform hover:scale-[1.02] pulse-gold"
              >
                ব্রোশিওর পেতে সাবমিট করুন
              </button>

              <p className="pt-2 text-center text-xs leading-relaxed text-[#CBD5E1]">
                তথ্য দিয়ে সাবমিট করুন এবং ১ মিনিটে ব্রোশিওর বুঝে নিন সরাসরি হোয়াটসঅ্যাপে!
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
