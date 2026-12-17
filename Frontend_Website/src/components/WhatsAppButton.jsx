import { MessageCircle } from "lucide-react";
import { waLink } from "../data/company";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink("Hello, I want to know about your PCD Pharma Franchise.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-whatsapp text-white shadow-xl shadow-green-900/25 ring-4 ring-white transition hover:scale-105 hover:bg-brand-whatsappDark"
    >
      <MessageCircle size={26} />
    </a>
  );
}
