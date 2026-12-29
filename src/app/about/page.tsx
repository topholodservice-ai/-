import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";
import AnimatedSection from "@/components/AnimatedSection";
import { stats } from "@/app/data";

export const metadata: Metadata = {
  title: "О компании — ТопХолодСервис | Ремонт рефконтейнеров",
  description:
    "ТопХолодСервис — команда сертифицированных инженеров с 12-летним опытом. Современный, премиальный и доступный сервис рефрижераторных контейнеров Thermo King, Carrier, Daikin.",
};

export default function AboutPage() {
  const team = [
    { name: "Алексей Морозов", role: "Генеральный директор", desc: "Основатель компании, 18 лет в сфере рефрижераторного оборудования" },
    { name: "Дмитрий Волков", role: "Главный инженер", desc: "Сертифицированный специалист Thermo King, 12 лет опыта" },
    { name: "Игорь Снегирёв", role: "Ведущий инженер", desc: "Эксперт по электронике Carrier и Daikin, 10 лет опыта" },
    { name: "Андрей Ледовский", role: "Ведущий инженер", desc: "Специалист по компрессорам, 8 лет опыта" },
  ];

  const certs = [
    "Сертификат Thermo King Certified Technician",
    "Авторизованный сервисный центр Carrier",
    "Сертифицированный партнёр Daikin",
    "Лицензия Ростехнадзора",
  ];

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50 rounded-full mb-3">
              О компании
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              ТопХолодСервис — ваш надёжный партнёр
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Мы специализируемся на ремонте и техническом обслуживании
              рефрижераторных контейнеров с 2014 года
            </p>
          </div>
        </AnimatedSection>

        {/* Mission */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <SectionTitle
                label="Наша миссия"
                title="Оборудование работает — ваш груз в безопасности"
                centered={false}
              />
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Мы понимаем: каждый час простоя рефконтейнера — это риск для
                  груза и репутации. Поэтому наша команда готова к выезду 24 часа в
                  сутки, 7 дней в неделю, без выходных и праздников.
                </p>
                <p>
                  За 12 лет работы мы накопили уникальный опыт обслуживания
                  рефрижераторных установок всех основных производителей. Наши
                  инженеры регулярно проходят обучение и сертификацию, а в сервисе
                  используются только оригинальные запасные части.
                </p>
                <p>
                  Мы не просто ремонтируем — мы помогаем выстроить систему
                  профилактического обслуживания, чтобы поломки случались как
                  можно реже.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay="200ms">
              <div className="bg-primary-50 rounded-2xl p-8 lg:p-10">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: `${stats.experience}+`, label: "Лет на рынке" },
                    { value: `${stats.containers.toLocaleString("ru-RU")}+`, label: "Контейнеров в сервисе" },
                    { value: "98%", label: "Клиентов возвращаются" },
                    { value: "2 ч", label: "Среднее время выезда" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-primary-600 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Why trust us */}
        <section className="mb-20">
          <AnimatedSection>
            <SectionTitle
              label="Почему нам доверяют"
              title="Наши преимущества"
              subtitle="Мы не универсальный сервис — мы специализируемся исключительно на рефрижераторном оборудовании"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Узкая специализация",
                desc: "Работаем только с рефрижераторными установками. Это не одно из направлений — это единственное.",
              },
              {
                title: "Сертифицированные инженеры",
                desc: "Каждый специалист имеет действующие сертификаты производителей оборудования.",
              },
              {
                title: "Собственный склад запчастей",
                desc: "Более 5000 позиций в наличии — от фильтров до компрессоров. Не нужно ждать поставки.",
              },
              {
                title: "Современное оборудование",
                desc: "Диагностические сканеры, вакуумные станции, весы для хладагента — всё для точной работы.",
              },
              {
                title: "Прозрачные цены",
                desc: "Фиксированная смета до начала работ. Никаких скрытых доплат и сюрпризов.",
              },
              {
                title: "Гарантия до 24 месяцев",
                desc: "Даём расширенную гарантию на все работы и установленные компоненты.",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={`${i * 100}ms`}>
                <div className="bg-white rounded-2xl p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-50 text-primary-500 mb-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-20">
          <AnimatedSection>
            <SectionTitle
              label="Команда"
              title="Наши специалисты"
              subtitle="Опытные инженеры, которые знают своё дело"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={`${i * 100}ms`}>
                <div className="text-center">
                  <div className="w-full aspect-square rounded-2xl bg-primary-50 mb-4 flex items-center justify-center overflow-hidden">
                    <svg className="w-20 h-20 text-primary-200" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                  <p className="text-sm font-medium text-primary-600 mb-1">{member.role}</p>
                  <p className="text-xs text-slate-500">{member.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section className="mb-20">
          <AnimatedSection>
            <SectionTitle
              label="Сертификаты"
              title="Лицензии и сертификаты"
              subtitle="Подтверждённая квалификация и допуски"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certs.map((cert, i) => (
              <AnimatedSection key={cert} delay={`${i * 100}ms`}>
                <div className="bg-white rounded-2xl p-6 card-shadow text-center hover:card-shadow-hover transition-all">
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-primary-50 mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-slate-700">{cert}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* CTA */}
        <AnimatedSection>
          <CTA />
        </AnimatedSection>
      </div>
    </div>
  );
}
