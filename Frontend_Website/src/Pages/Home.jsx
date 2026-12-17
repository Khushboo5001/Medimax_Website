import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import CategoriesWeDeal from "../components/CategoriesWeDeal";
import ProductRange from "../components/ProductRange";
import WhyPartner from "../components/WhyPartner";
import FranchiseProcess from "../components/FranchiseProcess";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <CategoriesWeDeal />
        <ProductRange />
        <WhyPartner />
        <FranchiseProcess />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
