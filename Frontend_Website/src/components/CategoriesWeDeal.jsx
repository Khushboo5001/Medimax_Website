import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";

const CATEGORIES = [
  {
    name: "Antibiotics",
    video: "/videos/medimax-antibiotics.mp4",
  },
  {
    name: "Capsules",
    video: "/videos/medimax-capsules.mp4",
  },
  {
    name: "Injections",
    video: "/videos/medimax-injections.mp4",
  },
  {
    name: "Syrups",
    video: "/videos/medimax-syrups.mp4",
  },
  {
    name: "Protein Powder",
    video: "/videos/medimax-protein-powder.mp4",
  },
  {
    name: "Creams And Oil",
    video: "/videos/medimax-creams-oil.mp4",
  },
  {
    name: "Paediatric Products",
    video: "/videos/medimax-paediatric.mp4",
  },
];

function useRevealInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return Boolean(
      prefersReducedMotion || typeof IntersectionObserver === "undefined"
    );
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible];
}

function CategoryCard({ category, index }) {
  const [cardRef, visible] = useRevealInView();

  return (
    <Link
      ref={cardRef}
      to={`/products?category=${encodeURIComponent(category.name)}`}
      style={{
        transitionDelay: `${(index % 4) * 80}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-stone-200/80 bg-white shadow-sm transition-all duration-700  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
    >
      {/* Curved Video Frame */}
      <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-b-[85px] overflow-hidden bg-stone-100 sm:h-44">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={`${category.name} video preview`}
          className="h-full w-full object-cover transition-transform duration-700 "
        >
          <source src={category.video} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/20 via-transparent to-transparent" />
      </div>

      {/* Card Body with Title & View Products Button */}
      <div className="flex flex-1 flex-col items-center justify-between px-5 pb-5 pt-4 text-center">
        <h3 className="font-display text-lg font-extrabold text-brand-dark transition-colors duration-300 group-hover:text-brand-red">
          {category.name}
        </h3>

        <span className="mt-3.5 inline-flex items-center gap-1.5  px-4 py-2 text-xs font-bold text-brand-red transition-all duration-300  sm:text-sm">
          View Products
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

export default function CategoriesWeDeal() {
  const [headerRef, headerVisible] = useRevealInView();
  const [allCardRef, allCardVisible] = useRevealInView();

  return (
    <section
      id="categories"
      className="relative overflow-hidden border-y border-stone-200/70 bg-[#FFF8F2] py-14 sm:py-18 lg:py-20"
    >
      {/* Subtle decorative warm highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-amber/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-brand-red/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div
          ref={headerRef}
          style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${headerVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
            }`}
        >
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-brand-red" />
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-red">
              Our Formulations
            </p>
            <span className="h-[2px] w-7 rounded-full bg-brand-red" />
          </div>

          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
            Categories We Deal In
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            Our pharmaceutical products are crafted with precision and care,
            adhering to the highest industry standards.
          </p>
        </div>

        {/* 7 Clickable Video Category Cards + All Products Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.name}
              category={category}
              index={index}
            />
          ))}

          {/* 8th Summary Card matching reference 4x2 grid */}
          <Link
            ref={allCardRef}
            to="/products"
            style={{
              transitionDelay: "240ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className={`group flex h-full cursor-pointer flex-col justify-between rounded-3xl bg-brand-dark p-6 text-white shadow-sm transition-all duration-700 hover:-translate-y-1.5 hover:bg-brand-charcoal hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber ${allCardVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-brand-amber">
                <Layers size={14} />
                Full Range
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-red text-white transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-2xl font-bold text-white">
                All Products
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                Explore our full range
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white  sm:text-sm">
                View All Products
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
