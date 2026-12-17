import { IMAGE_URL } from "../api";

// Fallback mapping when the API returns only categoryId
export const CATEGORY_BY_ID = {
  1: "Tablet",
  2: "Capsule",
  3: "Syrup",
  4: "Injection",
  5: "Protein Powder",
  6: "Creams And Oil",
  7: "Paediatric Products",
};

export function getCategoryLabel(product) {
  if (!product) return "";
  const raw =
    product.categoryName ||
    product.category_name ||
    product.category ||
    CATEGORY_BY_ID[Number(product.categoryId)] ||
    "";
  return String(raw).trim();
}

export function extractCategories(products = []) {
  const seen = new Map();
  for (const item of products) {
    const label = getCategoryLabel(item);
    if (!label) continue;
    const key = label.toLowerCase();
    if (!seen.has(key)) {
      seen.set(key, label);
    }
  }
  return Array.from(seen.values());
}

export function matchesCategory(product, selectedCategory) {
  if (!selectedCategory || selectedCategory === "All") return true;
  const prodCat = getCategoryLabel(product).toLowerCase();
  const target = selectedCategory.toLowerCase().trim();
  if (!prodCat) return false;
  return (
    prodCat === target ||
    prodCat === target.replace(/s$/, "") ||
    `${prodCat}s` === target
  );
}

export function getProductImage(image) {
  if (!image) return "";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${IMAGE_URL}${image}`;
}

export function formatPrice(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? `₹${n.toLocaleString("en-IN")}` : "";
}
