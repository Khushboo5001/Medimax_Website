import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const FOCUS_HIGHLIGHTS = [
  "Tablets & Capsules",
  "Syrups & Injections",

];

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return Boolean(prefersReducedMotion || typeof IntersectionObserver === "undefined");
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
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible];
}

function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const [ref, visible] = useInView();

  const hiddenTransform =
    direction === "left"
      ? "translate-x-8 translate-y-0"
      : direction === "right"
        ? "-translate-x-8 translate-y-0"
        : direction === "scale"
          ? "translate-y-6 scale-[0.96]"
          : "translate-y-7";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${visible
        ? "translate-x-0 translate-y-0 scale-100 opacity-100"
        : `opacity-0 ${hiddenTransform}`
        } ${className}`}
    >
      {children}
    </div>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-stone-100 bg-gradient-to-b from-[#FFFDF9] via-white to-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle warm ambient glow behind image grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-brand-amber/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Editorial About Us Content */}
          <div className="lg:col-span-6">
            <Reveal delay={0} direction="up">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-brand-red" />
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-red">
                  About Us
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} direction="up">
              <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.16] tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
                Welcome to{" "}
                <span className="text-brand-red">Medimax Pharmaceutical</span>

              </h2>
            </Reveal>

            <Reveal delay={180} direction="up">
              <p className="mt-6 text-base leading-relaxed text-brand-muted">
                Welcome to{" "}
                <strong className="font-semibold text-brand-dark">
                  Medimax Pharmaceutical
                </strong>
                , your trusted partner in the pharmaceutical industry. Dedicated
                to quality, innovation, and excellence.
              </p>
            </Reveal>

            <Reveal delay={270} direction="up">
              <p className="mt-4 hidden md:block text-base leading-relaxed text-brand-muted">
                We offer a{" "}

                wide range of pharmaceutical products

                , including tablets, capsules, syrups, injections, ointments.

                Medimax Pharmaceutical specializes in{" "}
                <strong className="font-semibold text-brand-dark">
                  PCD Pharma Franchise and Third-Party Manufacturing
                </strong>

              </p>
            </Reveal>

            <Reveal delay={360} direction="up">
              <blockquote className="mt-6 rounded-r-2xl border-l-4 border-brand-red bg-[#FFF8F2] px-5 py-4 text-sm font-medium leading-relaxed text-brand-dark shadow-sm sm:text-base">
                At Medimax Pharmaceutical, we believe in better healthcare
                through quality products, trust, and commitment.
              </blockquote>
            </Reveal>

            <Reveal delay={430} direction="up">
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {FOCUS_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 sm:text-sm"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-brand-red"
                    />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-dark shadow-sm transition hover:border-brand-red hover:text-brand-red"
                >
                  Explore Our Product Range
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Side: Pharmaceutical Medicines Bento Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {/* Top Wide Image */}
              <Reveal
                delay={140}
                direction="scale"
                className="col-span-2"
              >
                <div className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <img
                    src="/images/about-blister-packs.webp"
                    alt="Assorted pharmaceutical tablet and capsule blister packs"
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-64"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/25 via-transparent to-transparent opacity-80" />
                </div>
              </Reveal>

              {/* Bottom Left Image */}
              <Reveal delay={280} direction="up">
                <div className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-brand-dark shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <img
                    src="/images/about-pharma-capsules.webp"
                    alt="Red and white pharmaceutical capsules"
                    loading="lazy"
                    className="h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-52"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/30 via-transparent to-transparent" />
                </div>
              </Reveal>

              {/* Bottom Right Image */}
              <Reveal delay={400} direction="up">
                <div className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <img
                    src="/images/about-softgel-capsules.webp"
                    alt="Golden softgel pharmaceutical capsules"
                    loading="lazy"
                    className="h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-52"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/15 via-transparent to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
