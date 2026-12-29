type SectionTitleProps = {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = true,
}: SectionTitleProps) {
  return (
    <div
      className={`mb-10 lg:mb-14 ${centered ? "text-center" : ""}`}
    >
      {label && (
        <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50 rounded-full mb-3">
          {label}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base lg:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
