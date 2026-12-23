export const COMPANY = {
  shortName: "M.P",
  name: "Medimax Pharmaceutical",
  tagline: "PCD Pharma Franchise",
  logo: "/images/mp-logo.jpg",
  phone: "+91 98765 43210",
  whatsapp: "919876543210", // country code + number, without + or spaces
  email: "info@medimaxpharma.com",
  address: "Plot No. 12, Pharma Industrial Area, City, State - 141001",
  drugLicense: "Drug License No: XXXXXXXX",
  gst: "GSTIN: XXXXXXXXXXXXXXX",
};

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Products", href: "/products" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export const waLink = (text) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
