import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronRight, Search, X } from "lucide-react";
import { getAllProducts } from "../api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ProductCard from "../components/ProductCard";
import {
  extractCategories,
  getCategoryLabel,
  matchesCategory,
} from "../utils/products";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let alive = true;

    getAllProducts()
      .then((res) => {
        if (!alive) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        setProducts(list);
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

  const categories = useMemo(() => extractCategories(products), [products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      if (!matchesCategory(product, selectedCategory)) return false;
      if (!query) return true;

      const name = String(product.name || "").toLowerCase();
      const salt = String(
        product.chemicalComposition || product.composition || ""
      ).toLowerCase();
      const cat = getCategoryLabel(product).toLowerCase();

      return name.includes(query) || salt.includes(query) || cat.includes(query);
    });
  }, [products, selectedCategory, search]);

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark">
      <Navbar />

      <main>
        {/* Page header */}
        <section className="border-b border-stone-200 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FFF3E0] py-10 sm:py-6">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
              <Link to="/" className="transition hover:text-brand-red">
                Home
              </Link>
              <ChevronRight size={14} />
              <span className="text-brand-dark">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
              </span>
            </nav>

            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
                  Medimax Product Catalogue
                </p>
                <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                  {selectedCategory === "All"
                    ? "All  Products"
                    : `${selectedCategory} Range`}
                </h1>

              </div>

              {/* Search box */}
              <div className="relative w-full lg:w-80">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search medicine or salt..."
                  className="w-full rounded-full border border-stone-200 bg-white py-2.5 pl-10 pr-9 text-sm text-brand-dark outline-none transition placeholder:text-stone-400 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-brand-dark"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">

              {["All", ...categories].map((cat) => {
                const isActive =
                  selectedCategory.toLowerCase() === cat.toLowerCase();

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`group relative flex items-center overflow-hidden rounded-full
          border-2 transition-all duration-300 ease-out
          hover:[transform:rotate(-2deg)_translateY(-2px)]
          
          hover:shadow-[0_9px_16px_rgba(139,38,53,0.25)]
          ${isActive
                        ? "border-[#A52D43] bg-gradient-to-b from-[#FFF0F1] to-[#F5D5DA] text-[#872438]"
                        : "border-[#E7B7BF] bg-gradient-to-b from-white via-[#FFF5F5] to-[#F4DDE0] text-[#632D38] shadow-[0_4px_7px_rgba(120,40,55,0.16),inset_0_2px_3px_rgba(255,255,255,0.95)] hover:border-[#B94A60]"
                      }`}
                  >
                    {/* Glossy Highlight */}
                    <span className="absolute left-5 right-12 top-[2px] h-[35%] rounded-full bg-white/70 blur-[2px] pointer-events-none" />

                    {/* Category Name */}
                    <span className="relative whitespace-nowrap px-2.5 py-0.5 text-[10px] font-bold tracking-wide sm:px-4 sm:py-1 sm:text-sm">
                      {cat === "All" ? "All Products" : cat}
                    </span>

                    {/* Red Capsule End */}
                    <span className="relative flex h-full min-h-[25px] items-center justify-center border-l-2 border-[#FFFFFF]/50 bg-brand-redDark px-1.5 text-xs font-bold text-white shadow-[inset_0_2px_3px_rgba(255,255,255,0.4)] sm:min-h-[38px] sm:px-2.5 sm:text-lg">
                      <span className="drop-shadow-sm">✦</span>
                    </span>
                  </button>
                );
              })}

            </div>
          </div>
        </section>

        {/* Products grid */}
        <section className="py-10 sm:py-15">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {loading ? (
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-80 animate-pulse rounded-2xl bg-stone-100"
                  />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-stone-200 bg-[#FFFDF9] p-10 text-center">
                <p className="font-display text-lg font-bold text-brand-dark">
                  No matching products found
                </p>
                <p className="mt-2 text-sm text-brand-muted">
                  Try clearing your search or viewing all available products.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    handleCategoryChange("All");
                  }}
                  className="mt-5 rounded-full bg-brand-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-brand-redDark"
                >
                  Show All Products
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
