import Link from "next/link";

type CTAProps = {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  showPhone?: boolean;
  phone?: string;
};

export default function CTA({
  title = "Нужен ремонт рефконтейнера?",
  subtitle = "Оставьте заявку прямо сейчас — инженер свяжется с вами в течение 15 минут",
  buttonText = "Оставить заявку",
  buttonHref = "/contacts",
  showPhone = true,
  phone = "+7 (913) 957 3 657",
}: CTAProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl group">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500" />
      
      {/* Animated orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-24 h-24 border-2 border-white/20 rounded-full animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white/15 rounded-full animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="relative px-6 py-12 lg:px-12 lg:py-16 text-center">
        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
          {title}
        </h3>
        <p className="text-base lg:text-lg text-primary-100 mb-8 max-w-xl mx-auto">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-all shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30 text-base transform hover:-translate-y-0.5"
          >
            <svg
              className="w-5 h-5 group-hover/btn:scale-110 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            {buttonText}
          </Link>
          {showPhone && (
            <a
              href={`tel:${phone.replace(/\s/g, "").replace("+", "")}`}
              className="group/phone w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 text-white font-semibold rounded-full hover:bg-white/25 transition-all border border-white/20 hover:border-white/40 text-base backdrop-blur-sm transform hover:-translate-y-0.5"
            >
              <svg 
                className="w-5 h-5 group-hover/phone:scale-110 transition-transform animate-bounce-slow" 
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
              {phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
