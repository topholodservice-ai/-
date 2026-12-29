import Link from "next/link";

const footerLinks = {
  services: [
    { label: "Ремонт рефконтейнеров", href: "/services#repair" },
    { label: "Плановое ТО", href: "/services#maintenance" },
    { label: "Диагностика", href: "/services#diagnostics" },
    { label: "Заправка хладагентом", href: "/services#refrigerant" },
    { label: "Ремонт компрессоров", href: "/services#compressor" },
    { label: "Ремонт электроники", href: "/services#electronics" },
    { label: "Аварийный выезд", href: "/services#emergency" },
  ],
  company: [
    { label: "О компании", href: "/about" },
    { label: "Кейсы", href: "/cases" },
    { label: "Контакты", href: "/contacts" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="w-8 h-8 text-primary-400"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="2"
                  y="8"
                  width="32"
                  height="22"
                  rx="3"
                  className="fill-primary-900 stroke-primary-400"
                  strokeWidth="2"
                />
                <path
                  d="M2 14h32"
                  className="stroke-primary-400"
                  strokeWidth="2"
                />
                <path
                  d="M10 8v20"
                  className="stroke-primary-400"
                  strokeWidth="2"
                />
                <circle
                  cx="26"
                  cy="20"
                  r="3"
                  className="fill-primary-400"
                />
              </svg>
              <span className="text-lg font-bold text-white">ТопХолодСервис</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Современный. Премиальный. Доступный.
              <br />
              Профессиональный ремонт и техническое обслуживание рефрижераторных
              контейнеров. Работаем по всей России.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Услуги
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Компания
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Контакты
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+79139573657"
                  className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                >
                  +7 (913) 957 3 657
                </a>
              </li>
              <li>
                <a
                  href="mailto:topholodservice@gmail.com"
                  className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                >
                  topholodservice@gmail.com
                </a>
              </li>
              <li className="text-sm text-slate-400">
                г. Новосибирск, ул. Богдана-Хмельницого 67\1
              </li>
              <li className="text-xs text-slate-500 pt-1">
                Пн–Пт: 8:00–20:00
                <br />
                Сб: 9:00–18:00
                <br />
                Аварийный выезд: 24/7
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ТопХолодСервис. Все права защищены.
          </p>
          <p className="text-xs text-slate-600">
            Ремонт рефрижераторных установок Thermo King, Carrier, Daikin, Macro
          </p>
        </div>
      </div>
    </footer>
  );
}
