import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import AnimatedSection from "@/components/AnimatedSection";
import { contactInfo } from "@/app/data";

export const metadata: Metadata = {
  title: "Контакты — Связаться с нами | ТопХолодСервис",
  description:
    "Свяжитесь с ТопХолодСервис для заказа ремонта или обслуживания рефконтейнеров. Телефон +7 (913) 957 3 657, email topholodservice@gmail.com. Аварийный выезд 24/7.",
};

export default function ContactsPage() {
  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50 rounded-full mb-3">
              Контакты
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Свяжитесь с нами
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Оставьте заявку или позвоните — мы на связи 24/7
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <AnimatedSection>
            <div>
              <ContactForm
                title="Оставить заявку"
                submitLabel="Отправить заявку"
              />
            </div>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection delay="200ms">
            <div className="space-y-8">
              {/* Info cards */}
              <div className="space-y-5">
                {/* Phone */}
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Телефон</h3>
                      <a
                        href="tel:+79139573657"
                        className="text-lg font-bold text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        {contactInfo.phone}
                      </a>
                      <p className="text-xs text-slate-400 mt-1">
                        Аварийная линия: круглосуточно
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Email</h3>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-lg font-bold text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        {contactInfo.email}
                      </a>
                      <p className="text-xs text-slate-400 mt-1">
                        Отвечаем в течение 2 часов в рабочее время
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Адрес</h3>
                      <p className="text-base font-medium text-slate-700">
                        {contactInfo.address}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Сервисный центр и склад запчастей
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Часы работы</h3>
                      <p className="text-sm text-slate-700 whitespace-pre-line">
                        {contactInfo.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden card-shadow">
                <div className="aspect-video bg-primary-50 flex flex-col items-center justify-center p-8 text-center">
                  <svg className="w-12 h-12 text-primary-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm font-medium text-slate-500 mb-1">
                    {contactInfo.mapPlaceholder}
                  </p>
                  <p className="text-xs text-slate-400">
                    Замените этот блок на iframe из Яндекс.Карт
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
