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

// Preview items shown when the backend API is not connected yet
// export const SAMPLE_PRODUCTS = [
//   {
//     id: 1,
//     name: "Medimax-CL 625",
//     category: "Tablets",
//     composition: "Amoxycillin 500mg + Clavulanic Acid 125mg",
//     packing: "10x10 Alu-Alu",
//   },
//   {
//     id: 2,
//     name: "Pantamax-DSR",
//     category: "Capsules",
//     composition: "Pantoprazole 40mg + Domperidone 30mg SR",
//     packing: "10x10 Blister",
//   },
//   {
//     id: 3,
//     name: "Maxcold-DX",
//     category: "Syrups",
//     composition: "Dextromethorphan + Phenylephrine + CPM",
//     packing: "100 ml Bottle",
//   },
//   {
//     id: 4,
//     name: "Ceftimax-1000",
//     category: "Injections",
//     composition: "Ceftriaxone 1000mg Sterile Powder",
//     packing: "Vial + WFI",
//   },
//   {
//     id: 5,
//     name: "Maxdol-SP",
//     category: "Tablets",
//     composition: "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
//     packing: "10x10 Alu-Alu",
//   },
//   {
//     id: 6,
//     name: "Vitamax-Gold",
//     category: "Capsules",
//     composition: "Multivitamins + Minerals + Ginseng Softgel",
//     packing: "10x1x10 Softgel",
//   },
//   {
//     id: 7,
//     name: "Livomax-DS",
//     category: "Syrups",
//     composition: "Ayurvedic Liver Tonic & Enzyme Support",
//     packing: "200 ml Bottle",
//   },
//   {
//     id: 8,
//     name: "Maxgel-D3",
//     category: "Capsules",
//     composition: "Cholecalciferol 60,000 IU Softgel",
//     packing: "10x1x4 Blister",
//   },
// ];
