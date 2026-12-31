export default function AnimatedWrench({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width="32"
      height="32"
      className={className}
    >
      <defs>
        {/* Красный градиент для рукоятки */}
        <linearGradient id="wrenchHandle" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B0000" />
          <stop offset="25%" stopColor="#DC143C" />
          <stop offset="50%" stopColor="#FF4500" />
          <stop offset="75%" stopColor="#DC143C" />
          <stop offset="100%" stopColor="#8B0000" />
        </linearGradient>
        {/* Красный градиент для головки */}
        <linearGradient id="wrenchHead" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B0000" />
          <stop offset="30%" stopColor="#DC143C" />
          <stop offset="70%" stopColor="#FF4500" />
          <stop offset="100%" stopColor="#8B0000" />
        </linearGradient>
        {/* Тень для объёма */}
        <filter id="wrenchShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" floodColor="#8B0000" floodOpacity="0.5" />
        </filter>
        {/* Блик */}
        <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFB6C1" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#FFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <style>{`
        @keyframes wrench-turn {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-12deg); }
          40% { transform: rotate(8deg); }
          60% { transform: rotate(-5deg); }
          80% { transform: rotate(3deg); }
        }
        @keyframes spark-fly {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(0);
          }
        }
        .wrench-anim {
          transform-origin: 20px 20px;
          animation: wrench-turn 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .spark {
          animation: spark-fly 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
          opacity: 0;
        }
        .spark:nth-child(1) { --tx: -3px; --ty: -4px; animation-delay: 0.1s; }
        .spark:nth-child(2) { --tx: 2px; --ty: -5px; animation-delay: 0.2s; }
        .spark:nth-child(3) { --tx: -4px; --ty: -2px; animation-delay: 0.3s; }
        .spark:nth-child(4) { --tx: 3px; --ty: -3px; animation-delay: 0.4s; }
        .spark:nth-child(5) { --tx: -2px; --ty: -6px; animation-delay: 0.5s; }
        .spark:nth-child(6) { --tx: 4px; --ty: -4px; animation-delay: 0.6s; }
        .spark:nth-child(7) { --tx: -5px; --ty: -1px; animation-delay: 0.7s; }
        .spark:nth-child(8) { --tx: 1px; --ty: -5px; animation-delay: 0.8s; }
        .spark:nth-child(9) { --tx: -3px; --ty: -6px; animation-delay: 0.15s; }
        .spark:nth-child(10) { --tx: 3px; --ty: -3px; animation-delay: 0.25s; }
        .spark:nth-child(11) { --tx: -4px; --ty: -5px; animation-delay: 0.35s; }
        .spark:nth-child(12) { --tx: 2px; --ty: -4px; animation-delay: 0.45s; }
        .spark:nth-child(13) { --tx: -5px; --ty: -2px; animation-delay: 0.55s; }
        .spark:nth-child(14) { --tx: 4px; --ty: -6px; animation-delay: 0.65s; }
        .spark:nth-child(15) { --tx: -2px; --ty: -3px; animation-delay: 0.75s; }
        .spark:nth-child(16) { --tx: 3px; --ty: -5px; animation-delay: 0.85s; }

        @keyframes spark-glow {
          0%, 100% { opacity: 0; }
          20%, 80% { opacity: 1; }
        }
        .spark-glow {
          animation: spark-glow 0.6s ease-in-out infinite;
          opacity: 0;
        }
        .spark-glow:nth-child(1) { animation-delay: 0.1s; }
        .spark-glow:nth-child(2) { animation-delay: 0.2s; }
        .spark-glow:nth-child(3) { animation-delay: 0.3s; }
        .spark-glow:nth-child(4) { animation-delay: 0.4s; }
        .spark-glow:nth-child(5) { animation-delay: 0.5s; }
        .spark-glow:nth-child(6) { animation-delay: 0.6s; }
        .spark-glow:nth-child(7) { animation-delay: 0.7s; }
        .spark-glow:nth-child(8) { animation-delay: 0.8s; }
        .spark-glow:nth-child(9) { animation-delay: 0.15s; }
        .spark-glow:nth-child(10) { animation-delay: 0.25s; }
        .spark-glow:nth-child(11) { animation-delay: 0.35s; }
        .spark-glow:nth-child(12) { animation-delay: 0.45s; }

        @media (prefers-reduced-motion: reduce) {
          .wrench-anim, .spark, .spark-glow { animation: none; }
        }
      `}</style>

      {/* Свечение в точке контакта */}
      <g className="spark-glow" fill="#FFD700" opacity="0.6">
        <circle cx="13" cy="13" r="1.5" />
        <circle cx="14" cy="12" r="1.3" />
        <circle cx="12" cy="14" r="1.1" />
        <circle cx="15" cy="13" r="1.2" />
        <circle cx="13" cy="15" r="1.0" />
        <circle cx="14" cy="14" r="1.4" />
        <circle cx="12" cy="13" r="0.9" />
        <circle cx="15" cy="14" r="1.1" />
        <circle cx="13" cy="12" r="1.0" />
        <circle cx="14" cy="15" r="1.2" />
        <circle cx="11" cy="13" r="0.8" />
        <circle cx="16" cy="14" r="1.0" />
      </g>

      {/* Летающие жёлтые искры */}
      <g className="spark">
        <circle cx="13" cy="13" r="0.6" fill="#FFD700" />
        <circle cx="14" cy="12" r="0.5" fill="#FFA500" />
        <circle cx="12" cy="14" r="0.4" fill="#FFD700" />
        <circle cx="15" cy="13" r="0.5" fill="#FFD700" />
        <circle cx="13" cy="15" r="0.4" fill="#FFA500" />
        <circle cx="14" cy="14" r="0.6" fill="#FFD700" />
        <circle cx="12" cy="13" r="0.4" fill="#FFD700" />
        <circle cx="15" cy="14" r="0.5" fill="#FFA500" />
        <circle cx="13" cy="12" r="0.5" fill="#FFD700" />
        <circle cx="14" cy="15" r="0.4" fill="#FFD700" />
        <circle cx="11" cy="13" r="0.4" fill="#FFA500" />
        <circle cx="16" cy="14" r="0.5" fill="#FFD700" />
        <circle cx="13" cy="11" r="0.4" fill="#FFD700" />
        <circle cx="14" cy="16" r="0.5" fill="#FFA500" />
        <circle cx="12" cy="12" r="0.3" fill="#FFD700" />
        <circle cx="15" cy="15" r="0.4" fill="#FFD700" />
      </g>

      {/* Увеличенный красный ключ */}
      <g className="wrench-anim" filter="url(#wrenchShadow)">
        {/* Рукоятка */}
        <rect x="19" y="15" width="2" height="14" rx="0.5" fill="url(#wrenchHandle)" />
        
        {/* Рифление на рукоятке */}
        <line x1="19" y1="17" x2="21" y2="17" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="18.5" x2="21" y2="18.5" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="20" x2="21" y2="20" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="21.5" x2="21" y2="21.5" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="23" x2="21" y2="23" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="24.5" x2="21" y2="24.5" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />
        <line x1="19" y1="26" x2="21" y2="26" stroke="#5A0000" strokeWidth="0.3" opacity="0.6" />

        {/* Блик на рукоятке */}
        <rect x="19.5" y="15" width="0.5" height="14" rx="0.25" fill="url(#highlight)" />

        {/* Головка ключа (нижняя часть) */}
        <path d="M 16 15 Q 16 14 17 14 L 21 14 Q 22 14 22 15 L 22 18 Q 22 19 21 19 L 17 19 Q 16 19 16 18 Z" fill="url(#wrenchHead)" />
        
        {/* Верхняя часть головки с прорезью */}
        <path d="M 16 14 Q 16 12 17 12 L 21 12 Q 22.5 12 22.5 14 L 22.5 15.5 Q 22.5 16 22 16 L 16 16 Q 15.5 16 15.5 15.5 L 15.5 14 Q 15.5 13 16 13.5 Z" fill="url(#wrenchHead)" />
        
        {/* Прорезь в головке */}
        <rect x="19" y="12" width="1" height="4" rx="0.3" fill="#5A0000" />
        
        {/* Внутренняя тень прорези */}
        <rect x="19.1" y="12.1" width="0.8" height="3.8" rx="0.2" fill="#3A0000" opacity="0.6" />

        {/* Блик на головке */}
        <path d="M 17 13 L 20 13 L 20 15.5 L 17 15.5 Z" fill="url(#highlight)" opacity="0.4" />

        {/* Точки крепления/заклёпки */}
        <circle cx="17.5" cy="14" r="0.3" fill="#5A0000" />
        <circle cx="20.5" cy="14" r="0.3" fill="#5A0000" />
      </g>
    </svg>
  );
}
