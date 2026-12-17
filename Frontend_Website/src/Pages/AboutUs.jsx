import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { COMPANY } from "../data/company";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
          About Us
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold sm:text-4xl">
          {COMPANY.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
          We are a dedicated PCD Pharma Franchise company focused on quality
          WHO-GMP formulations, transparent business ethics, and reliable
          territory support for pharmaceutical distributors across India.
        </p>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
