import type { Metadata } from "next";
import CTA from "@/components/CTA";
import AnimatedSection from "@/components/AnimatedSection";
import { cases } from "@/app/data";

export const metadata: Metadata = {
  title: "Кейсы — Выполненные работы | ТопХолодСервис",
  description:
    "Примеры выполненных работ ТопХолодСервис по ремонту и обслуживанию рефрижераторных контейнеров. Thermo King, Carrier, Daikin, Macro.",
};

export default function CasesPage() {
  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50 rounded-full mb-3">
              Кейсы
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Примеры выполненных работ
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Реальные кейсы из нашей практики — от диагностики до сдачи объекта
            </p>
          </div>
        </AnimatedSection>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cases.map((item, i) => (
            <AnimatedSection key={item.title} delay={`${i * 100}ms`}>
              <div className="group bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                {/* Image */}
                <div className="relative overflow-hidden aspect-[3/2]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 text-xs font-semibold bg-primary-500 text-white rounded-full shadow-sm">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed flex-grow">
                    {item.desc}
                  </p>
                </div>
              </div>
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
