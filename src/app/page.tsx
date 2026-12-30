import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import AdvantageCard from "@/components/AdvantageCard";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedSplash from "@/components/AnimatedSplash";
import { advantages, services, steps, stats } from "@/app/data";

export const metadata: Metadata = {
  title: "Главная — Ремонт и обслуживание рефконтейнеров | ТопХолодСервис",
  description:
    "ТопХолодСервис — современный, премиальный и доступный сервис рефрижераторных контейнеров Thermo King, Carrier, Daikin. Выезд 24/7, сертифицированные инженеры, гарантия до 24 месяцев.",
};

export default function HomePage() {
  return (
    <>
      {/* Animated Splash Screen */}
      <AnimatedSplash />

      {/* Hero */}
      <Hero />

      {/* Advantages */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              label="Почему мы"
              title="Надёжный сервис для вашего оборудования"
              subtitle="Мы специализируемся исключительно на рефрижераторном оборудовании — это наша экспертиза и наше преимущество"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {advantages.map((adv, i) => (
              <AnimatedSection key={adv.title} delay={`${i * 100}ms`}>
                <AdvantageCard advantage={adv} index={i} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-16 lg:py-24 bg-primary-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              label="Услуги"
              title="Полный спектр услуг по обслуживанию"
              subtitle="От аварийного ремонта до планового ТО — закрываем все потребности вашего бизнеса"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {services.slice(0, 6).map((service, i) => (
              <AnimatedSection key={service.id} delay={`${i * 100}ms`}>
                <ServiceCard service={service} />
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center">
            <a
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full border border-primary-200 hover:bg-primary-50 hover:border-primary-300 transition-all"
            >
              Все услуги
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              label="Как мы работаем"
              title="4 простых шага к решению вашей проблемы"
              subtitle="Прозрачный процесс от заявки до гарантийного обслуживания"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <AnimatedSection key={step.num} delay={`${i * 150}ms`}>
                <div className="text-center relative group">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-primary-100 group-hover:bg-primary-300 transition-colors duration-500" />
                  )}
                  <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-full bg-primary-500 text-white text-xl font-bold mx-auto mb-4 shadow-lg shadow-primary-500/20 group-hover:shadow-xl group-hover:shadow-primary-500/40 group-hover:scale-110 transition-all duration-300">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-24 bg-slate-900 relative overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-accent-900/20" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: `${stats.experience}+`, label: "Лет опыта" },
              { value: `${stats.containers.toLocaleString("ru-RU")}+`, label: "Контейнеров отремонтировано" },
              { value: `${stats.clients}+`, label: "Довольных клиентов" },
              { value: `${stats.engineers}`, label: "Инженеров в команде" },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={`${i * 100}ms`}>
                <div className="text-center group">
                  <div className="text-3xl lg:text-5xl font-bold text-primary-400 mb-2 group-hover:text-accent-400 transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <CTA />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
