import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getAllProducts } from "../api";
import ProductCard from "./ProductCard";

const AUTO_SLIDE_MS = 3000;

const isTopSelling = (product) =>
  Number(product?.topSelling) === 1 || product?.topSelling === true;

const getVisibleCount = () => {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 4;
};

function InfiniteProductCarousel({ products, visibleCount, paused, onPauseChange }) {
  const { unitLength, track } = useMemo(() => {
    const count = products.length;
    const repeats = Math.ceil(Math.max(visibleCount, 4) / count);
    const unit = Array.from({ length: repeats }, () => products).flat();
    return {
      unitLength: unit.length,
      track: [...unit, ...unit, ...unit],
    };
  }, [products, visibleCount]);

  const [trackIndex, setTrackIndex] = useState(unitLength);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const touchStartX = useRef(null);

  const snapSilently = useCallback((targetIndex) => {
    setTransitionEnabled(false);
    setTrackIndex(targetIndex);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });
  }, []);

  const goNext = useCallback(() => {
    setTrackIndex((prev) => {
      const next = prev + 1;
      return next > track.length - visibleCount ? unitLength : next;
    });
  }, [track.length, visibleCount, unitLength]);

  const goPrev = useCallback(() => {
    setTrackIndex((prev) => {
      const next = prev - 1;
      return next < 0 ? unitLength : next;
    });
  }, [unitLength]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(goNext, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused, goNext]);

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (trackIndex >= unitLength * 2) {
      snapSilently(trackIndex - unitLength);
    } else if (trackIndex <= 0) {
      snapSilently(trackIndex + unitLength);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    onPauseChange(true);
  };

  const handleTouchEnd = (e) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (delta > 40) goNext();
      else if (delta < -40) goPrev();
    }
    touchStartX.current = null;
    onPauseChange(false);
  };

  const activeDot =
    ((trackIndex % products.length) + products.length) % products.length;

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        type="button"
        onClick={goPrev}
        aria-label="Move products left"
        className="absolute -left-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-stone-200 bg-white/95 text-brand-dark shadow-md backdrop-blur-sm transition hover:border-brand-red hover:bg-brand-red hover:text-white sm:-left-4"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Move products right"
        className="absolute -right-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-stone-200 bg-white/95 text-brand-dark shadow-md backdrop-blur-sm transition hover:border-brand-red hover:bg-brand-red hover:text-white sm:-right-4"
      >
        <ChevronRight size={20} />
      </button>

      <div className="-mx-2 overflow-hidden py-1 sm:-mx-2.5">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch ${
            transitionEnabled ? "transition-transform duration-700 ease-out" : ""
          }`}
          style={{
            transform: `translateX(-${trackIndex * (100 / visibleCount)}%)`,
          }}
        >
          {track.map((product, idx) => (
            <div
              key={`${product.id}-${idx}`}
              style={{ width: `${100 / visibleCount}%` }}
              className="flex shrink-0 px-2 sm:px-2.5"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {products.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {products.map((product, idx) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setTrackIndex(unitLength + idx)}
              aria-label={`Show ${product.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeDot === idx
                  ? "w-6 bg-brand-red"
                  : "w-2 bg-stone-300 hover:bg-brand-amber"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductRange() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let alive = true;

    getAllProducts()
      .then((response) => {
        if (!alive) return;
        const list = Array.isArray(response?.data) ? response.data : [];
        const top = list.filter(isTopSelling);
        setProducts(top.length > 0 ? top : list.slice(0, 8));
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="products" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
            Our Product Range
          </p>

          <h2 className="font-display mt-2 text-3xl font-bold text-brand-dark sm:text-4xl">
            Our Top Product Range
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            Trusted medicines for doctors, chemists, and PCD franchise partners.
          </p>
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: visibleCount }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl bg-stone-100"
              />
            ))}
          </div>
        ) : products.length > 0 ? (
          <InfiniteProductCarousel
            key={`${visibleCount}-${products.length}`}
            products={products}
            visibleCount={visibleCount}
            paused={paused}
            onPauseChange={setPaused}
          />
        ) : (
          <p className="mt-10 py-10 text-center text-brand-muted">
            No products found.
          </p>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-dark px-7 py-3 text-sm font-bold text-brand-dark transition hover:bg-brand-dark hover:text-white"
          >
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
