import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Minus,
  Package,
  Pill,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { getAllProducts } from "../api";
import { waLink } from "../data/company";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ProductCard from "../components/ProductCard";
import {
  formatPrice,
  getCategoryLabel,
  getProductImage,
  matchesCategory,
} from "../utils/products";

export default function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();

  const [product, setProduct] = useState(location.state?.product || null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(!location.state?.product);
  const [expandedId, setExpandedId] = useState(null);
  const showDescription = expandedId === String(id);

  useEffect(() => {
    let alive = true;
    window.scrollTo({ top: 0, behavior: "smooth" });

    getAllProducts()
      .then((res) => {
        if (!alive) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        const found =
          list.find((item) => String(item.id) === String(id)) ||
          location.state?.product ||
          null;

        setProduct(found);

        if (found) {
          const category = getCategoryLabel(found);
          const sameCategory = list.filter(
            (item) =>
              String(item.id) !== String(found.id) &&
              matchesCategory(item, category)
          );
          setRelated(sameCategory.slice(0, 4));
        }
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id, location.state?.product]);

  const categoryLabel = getCategoryLabel(product);
  const composition =
    product?.chemicalComposition || product?.composition || "";
  const description = product?.description || "";
  const price = formatPrice(product?.price);
  const imageSrc = getProductImage(product?.image);

  return (
    <div className="min-h-screen bg-[#FFFDF9] font-sans text-brand-dark">
      <Navbar />

      <main className="mx-auto max-w-6xl px-8 py-4 sm:px-8 sm:py-4">
        {/* Breadcrumb & Back link */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-stone-500">
            <Link to="/" className="transition hover:text-brand-red">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/products" className="transition hover:text-brand-red">
              Products
            </Link>
            {categoryLabel && (
              <>
                <ChevronRight size={14} />
                <Link
                  to={`/products?category=${encodeURIComponent(categoryLabel)}`}
                  className="transition hover:text-brand-red"
                >
                  {categoryLabel}
                </Link>
              </>
            )}
            {product?.name && (
              <>
                <ChevronRight size={14} />
                <span className="text-brand-dark">{product.name}</span>
              </>
            )}
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-dark transition hover:text-brand-red sm:text-sm"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>
        </div>

        {/* Product Detail Card */}
        {loading ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="h-96 animate-pulse rounded-3xl bg-stone-200/70 lg:col-span-5" />
            <div className="h-96 animate-pulse rounded-3xl bg-stone-200/70 lg:col-span-7" />
          </div>
        ) : !product ? (
          <div className="mt-10 rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-sm">
            <h1 className="font-display text-2xl font-extrabold text-brand-dark">
              Product Not Found
            </h1>
            <p className="mt-2 text-sm text-brand-muted">
              This product may have been updated or moved. Explore our full
              catalogue below.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-redDark"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Framed Product Image */}
            <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-5">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-200 bg-gradient-to-br from-[#FFF7ED] to-[#FEF2F2] p-6">
                <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                 
                  <span className="inline-flex w-fit items-center rounded-full border border-brand-amber/50 bg-brand-amberLight px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-dark">
                    Batch Released
                  </span>
                </div>

                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain transition duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="grid h-24 w-24 place-items-center rounded-3xl bg-white text-brand-red shadow-md">
                    <Pill size={48} strokeWidth={1.5} />
                  </div>
                )}
              </div>
            </div>

            {/* Right column: Full Product Information */}
            <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-7">
              {categoryLabel && (
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-amber/40 bg-brand-amberLight/70 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-brand-dark">
                  <span className="h-2 w-2 rounded-full bg-brand-red" />
                  {categoryLabel}
                </span>
              )}

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-brand-dark sm:text-3xl">
                  {product.name}
                </h1>
                {price && (
                  <span className="font-display rounded-xl bg-[#FFF8F2] px-3.5 py-1 text-lg font-extrabold text-brand-red sm:text-xl">
                    {price}
                  </span>
                )}
              </div>

              {/* Salt / Composition */}
              <div className="mt-4 rounded-2xl border border-stone-200 bg-[#FFFDF9] p-3.5 sm:p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-brand-red">
                  Salt / Chemical Composition
                </p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-brand-dark">
                  {composition || "Composition details available on request."}
                </p>
              </div>

              {/* Collapsible Description */}
              {description && (
                <div className="mt-3 overflow-hidden rounded-2xl border border-stone-200 bg-[#FFFDF9]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === String(id) ? null : String(id)
                      )
                    }
                    aria-expanded={showDescription}
                    className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-[#FFF8F2]"
                  >
                    <span className="text-xs font-extrabold uppercase tracking-widest text-brand-dark">
                      Description
                    </span>
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-brand-red shadow-sm ring-1 ring-stone-200">
                      {showDescription ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  {showDescription && (
                    <div className="border-t border-stone-200/80 px-4 py-3 text-sm leading-relaxed text-brand-muted">
                      {description}
                    </div>
                  )}
                </div>
              )}

              {/* Packing & Presentation Spec Cards */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">
                    Packing
                  </p>
                  <p className="font-display mt-0.5 flex items-center gap-2 text-base font-bold text-brand-dark sm:text-lg">
                    <Package size={17} className="text-brand-red" />
                    {product.packing || "Standard Pack"}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">
                    Presentation
                  </p>
                  <p className="font-display mt-0.5 text-base font-bold text-brand-dark sm:text-lg">
                    {categoryLabel || "Pharmaceutical Formulation"}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-brand-redDark"
                >
                  Get the Rate List
                  <ArrowRight size={17} />
                </Link>

                <a
                  href={waLink(
                    `Hello, I want franchise & rate list details for ${product.name}${
                      composition ? ` (${composition})` : ""
                    }${product.packing ? ` - Pack: ${product.packing}` : ""}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-bold text-white shadow-md shadow-green-600/20 transition hover:bg-brand-whatsappDark"
                >
                  <MessageCircle size={17} />
                  WhatsApp Us
                </a>
              </div>

              {/* Bottom Franchise Trust Strip */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-stone-200 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-stone-500">
                <span>✓ WHO-GMP Certified</span>
                <span>✓ Monopoly Rights Available</span>
                <span>✓ GST Billing & Fast Supply</span>
              </div>
            </div>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-stone-200 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
                  More In {categoryLabel}
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-brand-dark sm:text-3xl">
                  Related Products
                </h2>
              </div>

              <Link
                to={
                  categoryLabel
                    ? `/products?category=${encodeURIComponent(categoryLabel)}`
                    : "/products"
                }
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:text-brand-redDark"
              >
                View All {categoryLabel}
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
