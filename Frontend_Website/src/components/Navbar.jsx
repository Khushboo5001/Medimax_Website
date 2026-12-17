import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, LayoutGrid, Menu, Phone, X } from "lucide-react";
import { getAllProducts } from "../api";
import { COMPANY, NAV_LINKS, waLink } from "../data/company";
import { CATEGORY_BY_ID, extractCategories } from "../utils/products";

const FALLBACK_CATEGORIES = Object.values(CATEGORY_BY_ID).slice(0, 4);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  useEffect(() => {
    let alive = true;

    getAllProducts()
      .then((res) => {
        if (!alive) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        const apiCategories = extractCategories(list);
        if (apiCategories.length > 0) {
          setCategories(apiCategories);
        }
      })
      .catch(() => {
        // Keep fallback categories if backend is offline
      });

    return () => {
      alive = false;
    };
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileProductsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      {/* Top info bar for desktop */}
      <div className="hidden bg-brand-dark text-xs text-stone-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-amber" />
            WHO-GMP Certified Formulations • Monopoly Rights Across India
          </p>
          <a
            href={`tel:${COMPANY.phone}`}
            className="flex items-center gap-1.5 font-medium text-white transition hover:text-brand-amber"
          >
            <Phone size={13} />
            {COMPANY.phone}
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <Link to="/#home" onClick={closeAll} className="flex items-center gap-3">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-brand-amber bg-black shadow-sm">
            <img
              src={COMPANY.logo}
              alt={`${COMPANY.name} logo`}
              className="h-full w-full scale-105 object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-brand-dark">
              Medimax
            </span>
            <span className="block text-[11px] font-bold uppercase tracking-widest text-brand-red">
              Pharmaceutical
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            if (link.label !== "Products") {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-semibold text-stone-600 transition hover:text-brand-red"
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link
                  to="/products"
                  onClick={closeAll}
                  className={`inline-flex items-center gap-1 text-sm font-semibold transition ${
                    dropdownOpen
                      ? "text-brand-red"
                      : "text-stone-600 hover:text-brand-red"
                  }`}
                >
                  Products
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {/* Hover dropdown */}
                {dropdownOpen && (
                  <div className="absolute left-0 top-full w-64 pt-3">
                    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-xl ring-1 ring-black/5">
                      <Link
                        to="/products"
                        onClick={closeAll}
                        className="flex items-center justify-between rounded-xl bg-[#FFF8F2] px-3.5 py-2.5 text-sm font-bold text-brand-dark transition hover:bg-brand-red hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <LayoutGrid size={15} />
                          All Products
                        </span>
                        <ArrowRight size={14} />
                      </Link>

                      <div className="my-2 border-t border-stone-100 px-3 pt-2">
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400">
                          Categories
                        </p>
                      </div>

                      <div className="max-h-64 space-y-0.5 overflow-y-auto">
                        {categories.map((cat) => (
                          <Link
                            key={cat}
                            to={`/products?category=${encodeURIComponent(cat)}`}
                            onClick={closeAll}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 hover:text-brand-red"
                          >
                            <span>{cat}</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Hello, I want to enquire about your PCD Pharma Franchise.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-redDark sm:inline-block"
          >
            Get Franchise
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-lg text-brand-dark hover:bg-stone-100 md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-5 pb-5 md:hidden">
          {NAV_LINKS.map((link) => {
            if (link.label !== "Products") {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={closeAll}
                  className="block border-b border-stone-100 py-3.5 text-sm font-semibold text-brand-dark"
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div key={link.href} className="border-b border-stone-100">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="flex w-full items-center justify-between py-3.5 text-sm font-semibold text-brand-dark"
                >
                  <span>Products</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      mobileProductsOpen ? "rotate-180 text-brand-red" : ""
                    }`}
                  />
                </button>

                {mobileProductsOpen && (
                  <div className="mb-3 space-y-1 rounded-xl bg-[#FFF8F2] p-2">
                    <Link
                      to="/products"
                      onClick={closeAll}
                      className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-bold text-brand-red shadow-sm"
                    >
                      <span>All Products</span>
                      <ArrowRight size={14} />
                    </Link>
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/products?category=${encodeURIComponent(cat)}`}
                        onClick={closeAll}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-white hover:text-brand-red"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <a
            href={waLink("Hello, I want to know about your PCD Pharma Franchise.")}
            target="_blank"
            rel="noreferrer"
            onClick={closeAll}
            className="mt-4 block rounded-full bg-brand-whatsapp py-3 text-center text-sm font-bold text-white transition hover:bg-brand-whatsappDark"
          >
            Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
