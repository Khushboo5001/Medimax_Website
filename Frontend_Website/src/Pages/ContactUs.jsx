import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark">
      <Navbar />
      <main>
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
