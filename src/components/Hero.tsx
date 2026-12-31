import CTA from "./CTA";

export default function Hero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source
          src="https://cdn.pixabay.com/video/2024/10/22/232824-950995259_large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay on video */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/70 via-primary-800/60 to-accent-900/70" />

      {/* Animated gradient background (fallback + enhancement) */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50/30" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-[75%] h-[75%] bg-gradient-to-br from-primary-200/30 to-accent-200/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/4 -right-1/4 w-[60%] h-[60%] bg-gradient-to-bl from-accent-200/25 to-primary-100/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute -bottom-1/4 left-1/3 w-[50%] h-[50%] bg-gradient-to-t from-primary-100/30 to-accent-100/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        
        {/* Moving light streaks */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-1/4 left-0 w-96 h-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent animate-shimmer" style={{ animationDuration: '4s' }} />
          <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-300 to-transparent animate-shimmer" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute top-3/4 left-0 w-64 h-1 bg-gradient-to-r from-transparent via-primary-200 to-transparent animate-shimmer" style={{ animationDuration: '6s', animationDelay: '2s' }} />
        </div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge with modern design */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-full mb-6 border border-primary-200/30 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-700">
              Работаем по всей России
            </span>
          </div>

          {/* Title with gradient text */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Ремонт и обслуживание{" "}
            <span className="gradient-text">рефконтейнеров</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Профессиональный сервис рефрижераторных установок{" "}
            <strong className="text-slate-700">Thermo King</strong>,{" "}
            <strong className="text-slate-700">Carrier</strong>,{" "}
            <strong className="text-slate-700">Daikin</strong>. Выезд инженера в
            течение 2 часов. Гарантия до 24 месяцев.
          </p>

          {/* CTA Buttons with modern design */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a
              href="/contacts"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-full hover:from-primary-600 hover:to-accent-600 active:from-primary-700 active:to-accent-700 transition-all shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 text-base transform hover:-translate-y-0.5"
            >
              <svg
                className="w-5 h-5 group-hover:scale-110 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Оставить заявку
            </a>
            <a
              href="tel:+79139573657"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 font-semibold rounded-full hover:bg-primary-50 border border-slate-200 hover:border-primary-200 transition-all text-base transform hover:-translate-y-0.5"
            >
              <svg
                className="w-5 h-5 text-primary-500 group-hover:scale-110 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              +7 (913) 957 3 657
            </a>
          </div>
        </div>

        {/* Brand logos strip with modern design */}
        <div className="mt-16 lg:mt-20 flex flex-wrap items-center justify-center gap-4 lg:gap-8 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          {["Thermo King", "Carrier", "Daikin", "Macro"].map((brand, i) => (
            <div
              key={brand}
              className="group px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full text-sm font-semibold text-slate-500 border border-slate-100 hover:border-primary-200 hover:text-primary-600 hover:shadow-md transition-all duration-300 cursor-default animate-fade-in-up"
              style={{ animationDelay: `${0.8 + i * 0.1}s` }}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
