import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/landing/Hero";
import { Heritage } from "@/components/landing/Heritage";
import { Values } from "@/components/landing/Values";
import { FloorPlan } from "@/components/landing/FloorPlan";
import { InquiryForm } from "@/components/landing/InquiryForm";
import { Authority } from "@/components/landing/Authority";
import { Location } from "@/components/landing/Location";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { SolviX } from "@/components/landing/SolviX";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট — আপনার স্বপ্নের রাজকীয় ঠিকানা" },
      { name: "description", content: "বসুন্ধরা আবাসিক এলাকায় প্রিমিয়াম লাক্সারি অ্যাপার্টমেন্ট। RAJUK অনুমোদিত, রেডি টু মুভ। আজই ভিজিট বুক করুন।" },
      { property: "og:title", content: "বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট" },
      { property: "og:description", content: "Dubai-style luxury living in Bashundhara R/A, Dhaka." },
    ],
  }),
});

function Index() {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <Heritage />
      <Values />
      <FloorPlan />
      <InquiryForm />
      <Authority />
      <Location />
      <Footer />
      <SolviX />
      <WhatsAppFloat />
    </main>
  );
}
