"use client";

import { useState, type FormEvent } from "react";
import { serviceOptions } from "@/app/data";
import type { FormData, FormStatus } from "@/app/types";

type ContactFormProps = {
  title?: string;
  submitLabel?: string;
  compact?: boolean;
};

export default function ContactForm({
  title = "Оставить заявку",
  submitLabel = "Отправить заявку",
  compact = false,
}: ContactFormProps) {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    service: "",
    comment: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.name.trim()) {
      newErrors.name = "Введите ваше имя";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Введите номер телефона";
    } else if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      newErrors.phone = "Некорректный формат номера";
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Некорректный формат email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", email: "", service: "", comment: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (status === "success") {
    return (
      <div
        className={`relative overflow-hidden bg-white rounded-2xl p-6 lg:p-10 card-shadow text-center ${
          compact ? "" : "max-w-lg"
        } mx-auto group`}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-green-50 to-emerald-50 text-green-500 mx-auto mb-4 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Заявка отправлена!</h3>
          <p className="text-sm text-slate-500 mb-4">
            Мы свяжемся с вами в ближайшее время. Обычно отвечаем в течение 30 минут.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="text-sm font-medium text-primary-600 hover:text-primary-700 underline underline-offset-2 hover:decoration-primary-500 transition-colors"
          >
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500";
  const inputNormal = "bg-white border-slate-200 text-slate-800 placeholder:text-slate-400";
  const inputError = "bg-red-50 border-red-300 text-red-800 placeholder:text-red-300";

  return (
    <div
      className={`relative overflow-hidden bg-white rounded-2xl p-6 lg:p-10 card-shadow ${
        compact ? "" : "max-w-lg"
      } mx-auto group/form`}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-2xl opacity-0 group-hover/form:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover/form:text-primary-600 transition-colors">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">
          Заполните форму — мы перезвоним в течение 15 минут
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
              Имя <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Как к вам обращаться?"
              className={`${inputBase} ${inputNormal} ${errors.name ? inputError : ""} focus:ring-primary-500/30`}
              required
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
              Телефон <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+7 (___) ___-__-__"
              className={`${inputBase} ${inputNormal} ${errors.phone ? inputError : ""} focus:ring-primary-500/30`}
              required
            />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email <span className="text-slate-400">(необязательно)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@example.com"
              className={`${inputBase} ${inputNormal} ${errors.email ? inputError : ""} focus:ring-primary-500/30`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>

          {/* Service */}
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">
              Услуга
            </label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              className={`${inputBase} ${inputNormal} focus:ring-primary-500/30`}
            >
              {serviceOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Comment */}
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-slate-700 mb-1">
              Комментарий <span className="text-slate-400">(необязательно)</span>
            </label>
            <textarea
              id="comment"
              name="comment"
              value={form.comment}
              onChange={handleChange}
              rows={3}
              placeholder="Опишите проблему или задачу..."
              className={`${inputBase} ${inputNormal} resize-none focus:ring-primary-500/30`}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-accent-600 active:from-primary-700 active:to-accent-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transform hover:-translate-y-0.5"
          >
            {status === "loading" ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Отправка...
              </span>
            ) : (
              submitLabel
            )}
          </button>

          {/* Error */}
          {status === "error" && (
            <p className="text-sm text-red-500 text-center bg-red-50 rounded-lg p-3">
              Не удалось отправить заявку. Попробуйте позвонить нам:{" "}
              <a href="tel:+79139573657" className="font-medium underline hover:text-red-600">
                +7 (913) 957 3 657
              </a>
            </p>
          )}

          {/* Privacy note */}
          <p className="text-xs text-slate-400 text-center leading-relaxed">
            Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
          </p>
        </form>
      </div>
    </div>
  );
}
