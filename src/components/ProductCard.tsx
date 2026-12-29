"use client";

import type { Product } from "@/app/data";

type Props = {
  product: Product;
};

function addToCart(product: Product) {
  if (!product.inStock) return;

  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item: { productId: string }) => item.productId === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    // Show feedback
    const btn = document.getElementById(`btn-${product.id}`);
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Добавлено`;
      btn.classList.add("bg-green-600", "border-green-600");
      btn.classList.remove("bg-primary-500", "hover:bg-primary-600");
      setTimeout(() => {
        btn.innerHTML = original;
        btn.classList.remove("bg-green-600", "border-green-600");
        btn.classList.add("bg-primary-500", "hover:bg-primary-600");
      }, 1500);
    }
  } catch (err) {
    console.error("Ошибка добавления в корзину:", err);
  }
}

function formatPrice(price: number): string {
  return price.toLocaleString("ru-RU") + " ₽";
}

export default function ProductCard({ product }: Props) {
  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 flex flex-col ${!product.inStock ? "opacity-60" : ""}`}>
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="relative">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3] bg-gradient-to-br from-primary-50 to-accent-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm">
              <span className="px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-full shadow-lg">
                Нет в наличии
              </span>
            </div>
          )}
          {product.oldPrice && (
            <div className="absolute top-3 left-3 px-2.5 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-md">
              -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          {/* Brand + SKU */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium px-2 py-1 bg-gradient-to-r from-primary-50 to-accent-50 text-primary-600 rounded-full">{product.brand}</span>
            <span className="text-xs text-slate-400 font-mono">{product.sku}</span>
          </div>

          {/* Name */}
          <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug group-hover:text-primary-600 transition-colors">{product.name}</h3>

          {/* Description */}
          <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-grow line-clamp-2 group-hover:text-slate-600 transition-colors">
            {product.desc}
          </p>

          {/* Price + Button */}
          <div className="flex items-end justify-between gap-3 pt-3 border-t border-slate-100">
            <div>
              {product.oldPrice && (
                <span className="text-xs text-slate-400 line-through block">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              <span className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                {formatPrice(product.price)}
              </span>
            </div>

            <button
              id={`btn-${product.id}`}
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all transform hover:-translate-y-0.5 ${
                product.inStock
                  ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:from-primary-600 hover:to-accent-600 active:from-primary-700 active:to-accent-700 shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {product.inStock ? "В корзину" : "Нет в наличии"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
