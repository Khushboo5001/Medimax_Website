import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, waLink } from "../data/company";

const HERO_SLIDES = [
  {
    image: "/images/hero-pharma-bg.jpg",
    alt: "Pharmaceutical capsules, tablets, and sterile vials",
    badge: `${COMPANY.tagline} Partner`,
  },
  {
    image: "/images/hero-family-bg.jpg",
    alt: "Happy and healthy parents with cheerful children",
    badge: "Trusted for Healthier, Happier Families",
  },
  {
    image: "/images/hero-quality-bg.jpg",
    alt: "Pharmacist holding quality-tested medicine packaging",
    badge: "WHO-GMP Certified Formulations",
  },
  {
    image: "/images/hero-care-bg.jpg",
    alt: "Doctor caring for a smiling child and parent",
    badge: "Backed by Medical Trust Across India",
  },
];

// const HIGHLIGHTS = [
//   { value: "WHO-GMP", label: "Certified Quality" },
//   { value: "100%", label: "Monopoly Rights" },
//   { value: "24-48h", label: "Fast Dispatch" },
// ];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const PRODUCTS = ["Tablets", "Capsules", "Syrups"];

  const [activeProduct, setActiveProduct] = useState(0);

  useEffect(() => {
    const productTimer = setInterval(() => {
      setActiveProduct((prev) => (prev + 1) % PRODUCTS.length);
    }, 2500);

    return () => clearInterval(productTimer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeSlide]);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[580px] items-center overflow-hidden bg-[#FFFDF9] py-16 sm:min-h-[630px] sm:py-1"
    >
      {/* Background carousel images */}
      {HERO_SLIDES.map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
        />
      ))}

      {/* Soft warm-white gradient overlay so left-side text stays crisp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFDF9]/95 via-[#FFFDF9]/85 to-[#FFFDF9]/40 lg:via-[#FFFDF9]/75 lg:to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-brand-amber/50 bg-white/90 px-4 py-1.5  text-xs font-bold uppercase tracking-wider text-brand-dark shadow-sm backdrop-blur-sm">
            <ShieldCheck size={16} className="text-brand-red" />
            {HERO_SLIDES[activeSlide].badge}
          </div> */}


          <div className="">
            <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-[60px]">

              {/* Fixed first word */}
              <span className="block">
                Quality
              </span>

              {/* Animated middle word */}
              <span className="relative mt-1 inline-flex flex-col items-start overflow-hidden text-[#fb0102]">

                <span
                  key={activeProduct}
                  className="product-word-animation"
                >
                  {PRODUCTS[activeProduct]}
                </span>

                {/* Animated underline */}
                <span
                  key={`underline-${activeProduct}`}
                  className="product-underline-animation block h-[5px] w-full rounded-full bg-[#fb0102]"
                />

              </span>

              {/* Fixed company name */}
              <span className="mt-2 block">
                from Medimax
                <br />
                Pharmaceutical
              </span>

            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed font-semibold text-brand-red   text-[#fb0102] sm:text-base">
              Because Every Life Deserves Better Health
            </p>
          </div>


          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-brand-redDark"
            >
              Apply for Franchise
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-dark bg-white/90 px-6 py-3.5 text-sm font-bold text-brand-dark backdrop-blur-sm transition hover:bg-brand-dark hover:text-white"
            >
              Explore Products
              <ArrowRight size={17} />
            </a>

            <a
              href={waLink("Hello, I want to check territory availability for a PCD Pharma Franchise.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-brand-whatsappDark"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>

         
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 rounded-full border border-stone-200/80 bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-sm sm:bottom-7 sm:right-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="grid h-7 w-7 place-items-center rounded-full text-brand-dark transition hover:bg-stone-100"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-1.5 px-1">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${index === activeSlide
                ? "w-6 bg-brand-red"
                : "w-2 bg-stone-300 hover:bg-brand-amber"
                }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="grid h-7 w-7 place-items-center rounded-full text-brand-dark transition hover:bg-stone-100"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
