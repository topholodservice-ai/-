"use client";

import { useState, useEffect } from "react";
import { CartItem } from "@/app/types";
import AnimatedSection from "@/components/AnimatedSection";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    } catch {
      setCart([]);
    }
  }, []);

  const updateQuantity = (productId: string, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.productId === productId) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeFromCart = (productId: string) => {
    const updated = cart.filter((item) => item.productId !== productId);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          name,
          phone,
          email,
          address,
          comment,
          total,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));
        setCart([]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (cart.length === 0 && status !== "success") {
    return (
      <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <svg className="w-20 h-20 text-slate-300 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">Корзина пуста</h1>
          <p className="text-slate-500 mb-8">Добавьте запчасти из каталога</p>
          <a
            href="/catalog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-600 transition-colors"
          >
            Перейти в каталог
          </a>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-50 text-green-500 mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">Заказ оформлен!</h1>
          <p className="text-slate-500 mb-8">
            Мы свяжемся с вами для подтверждения. Обычно отвечаем в течение 30 минут.
          </p>
          <a
            href="/catalog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-600 transition-colors"
          >
            Продолжить покупки
          </a>
        </div>
      </div>
    );
  }

  const inputBase = "w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500";
  const inputNormal = "bg-white border-slate-200 text-slate-800 placeholder:text-slate-400";

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-8">Корзина</h1>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, i) => (
              <AnimatedSection key={item.productId} delay={`${i * 80}ms`}>
                <div className="bg-white rounded-2xl p-4 lg:p-6 card-shadow flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-grow min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 mb-1 truncate">{item.name}</h3>
                    <p className="text-sm text-slate-500 mb-3">{item.price.toLocaleString("ru-RU")} ₽</p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.productId, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-colors"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-colors"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="ml-auto p-2 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-slate-900">
                      {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Order Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 card-shadow sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Оформление заказа</h2>

              <div className="mb-4 p-4 bg-primary-50 rounded-xl">
                <div className="flex justify-between text-sm text-slate-600 mb-1">
                  <span>Товаров:</span>
                  <span>{cart.reduce((s, i) => s + i.quantity, 0)} шт.</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-slate-900">
                  <span>Итого:</span>
                  <span>{total.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    placeholder="Имя *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`${inputBase} ${inputNormal}`}
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Телефон *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`${inputBase} ${inputNormal}`}
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${inputBase} ${inputNormal}`}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Адрес доставки *"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={`${inputBase} ${inputNormal}`}
                    required
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Комментарий"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className={`${inputBase} ${inputNormal} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading" || cart.length === 0}
                  className="w-full py-3.5 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 active:bg-primary-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
                >
                  {status === "loading" ? "Отправка..." : "Оформить заказ"}
                </button>

                {status === "error" && (
                  <p className="text-sm text-red-500 text-center">Ошибка отправки. Попробуйте позже.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
