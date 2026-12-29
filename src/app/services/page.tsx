import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import AnimatedSection from "@/components/AnimatedSection";
import { services } from "@/app/data";

export const metadata: Metadata = {
  title: "Услуги — Ремонт рефконтейнеров | ТопХолодСервис",
  description:
    "ТопХолодСервис — современный сервис рефрижераторных установок Thermo King, Carrier, Daikin. Плановое ТО, диагностика, заправка хладагентом, ремонт компрессоров и электроники.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50 rounded-full mb-3">
              Услуги
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Полный спектр услуг по обслуживанию рефконтейнеров
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Выполняем все виды работ — от планового ТО до капитального ремонта
              рефрижераторных установок любых марок
            </p>
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <AnimatedSection key={service.id} delay={`${i * 100}ms`}>
              <ServiceCard service={service} />
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 lg:mt-24">
          <AnimatedSection>
            <CTA />
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
