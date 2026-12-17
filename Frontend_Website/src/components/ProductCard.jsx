import { Link } from "react-router-dom";
import { ArrowUpRight, Pill } from "lucide-react";
import {
  formatPrice,
  getCategoryLabel,
  getProductImage,
} from "../utils/products";

export default function ProductCard({ product }) {
  const category = getCategoryLabel(product);
  const composition = product.chemicalComposition || product.composition || "";
  const price = formatPrice(product.price);
  const imageSrc = getProductImage(product.image);

  return (
    <Link
      to={`/products/${product.id}`}
      state={{ product }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-200 "
    >
      {/* Image area */}
      <div className="flex h-[185px] shrink-0 items-center justify-center overflow-hidden border-b border-dashed border-stone-200 bg-gradient-to-br from-[#FFF7ED] to-[#FEF2F2] p-4 sm:h-[200px]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            className="block max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-red shadow-sm">
            <Pill size={34} strokeWidth={1.6} />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display line-clamp-2 min-h-[24px] text-base font-bold uppercase leading-6 text-brand-dark transition-colors group-hover:text-brand-red sm:text-lg">
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 min-h-[38px] text-[13px] leading-[19px] text-brand-muted sm:text-sm">
          {composition || "WHO-GMP Certified Pharmaceutical Formulation"}
        </p>

        {/* Category & pack tags */}
        <div className="mt-3 flex min-h-[26px] flex-wrap gap-1.5">
          {category && (
            <span className="rounded-md bg-brand-amberLight/70 px-2.5 py-0.5 text-[11px] font-bold text-brand-dark">
              {category}
            </span>
          )}
          {product.packing && (
            <span className="rounded-md border border-stone-200 px-2 py-0.5 text-[11px] font-medium text-stone-700">
              Pack {product.packing}
            </span>
          )}
        </div>

        {/* Price + action */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5">
          <span className="font-display text-lg font-bold text-brand-dark">
            {price || "Enquire"}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg group-hover:bg-brand-red px-3.5 py-2 text-xs font-bold text-white transition bg-brand-redDark sm:text-sm">
            View Product
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
