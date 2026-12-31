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
        {/* Стальной градиент */}
        <linearGradient id="wrenchMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6B7280" />
          <stop offset="30%" stopColor="#9CA3AF" />
          <stop offset="50%" stopColor="#D1D5DB" />
          <stop offset="70%" stopColor="#9CA3AF" />
          <stop offset="100%" stopColor="#4B5563" />
        </linearGradient>
        {/* Внутренняя тень */}
        <linearGradient id="wrenchInner" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
        {/* Блик */}
        <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F3F4F6" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#FFF" stopOpacity="0" />
        </linearGradient>
        {/* Тень */}
        <filter id="wrenchShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" floodColor="#000" floodOpacity="0.4" />
        </filter>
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

      {/* Ключ автомеханика (рожковый) */}
      <g className="wrench-anim" filter="url(#wrenchShadow)">
        {/* Рукоятка (сужающаяся) */}
        <path d="M 17,16 L 17,26 Q 17,28 19,28 L 21,28 Q 23,28 23,26 L 23,16 Z" fill="url(#wrenchMetal)" />
        {/* Блик на рукоятке */}
        <path d="M 18,17 L 18,26 Q 18,27 19,27 L 21,27 Q 22,27 22,26 L 22,17 Z" fill="url(#highlight)" opacity="0.5" />
        {/* Рифление на рукоятке */}
        <line x1="18" y1="18" x2="18" y2="26" stroke="#374151" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="18" x2="19" y2="26" stroke="#374151" strokeWidth="0.3" opacity="0.5" />
        <line x1="20" y1="18" x2="20" y2="26" stroke="#374151" strokeWidth="0.3" opacity="0.5" />
        <line x1="21" y1="18" x2="21" y2="26" stroke="#374151" strokeWidth="0.3" opacity="0.5" />
        <line x1="22" y1="18" x2="22" y2="26" stroke="#374151" strokeWidth="0.3" opacity="0.5" />
        
        {/* Соединение */}
        <path d="M 17,16 Q 17,14 19,14 L 21,14 Q 23,14 23,16 Z" fill="url(#wrenchMetal)" />
        
        {/* Рожковая головка */}
        <path d="M 15,14 L 15,10 Q 15,8 17,8 L 19,8 Q 20,8 20,10 L 20,14 Z" fill="url(#wrenchMetal)" />
        <path d="M 20,14 L 20,10 Q 20,8 22,8 L 24,8 Q 25,8 25,10 L 25,14 Z" fill="url(#wrenchMetal)" />
        
        {/* Внутренняя часть рожка */}
        <path d="M 16,14 L 16,11 Q 16,9.5 17.5,9.5 L 18.5,9.5 Q 19.5,9.5 19.5,11 L 19.5,14 Z" fill="url(#wrenchInner)" />
        <path d="M 20.5,14 L 20.5,11 Q 20.5,9.5 21.5,9.5 L 22.5,9.5 Q 24,9.5 24,11 L 24,14 Z" fill="url(#wrenchInner)" />
        
        {/* Зубцы */}
        <path d="M 15,10 L 15,8 Q 15,7 16,7 L 17,7 Q 18,7 18,8 L 18,10 Z" fill="url(#wrenchMetal)" />
        <path d="M 25,10 L 25,8 Q 25,7 24,7 L 23,7 Q 22,7 22,8 L 22,10 Z" fill="url(#wrenchMetal)" />
        
        {/* Блик на рожке */}
        <path d="M 16,11 L 16,9 Q 16,8.5 17,8.5 L 18,8.5 Q 19,8.5 19,9 L 19,11 Z" fill="url(#highlight)" opacity="0.4" />
        <path d="M 21,11 L 21,9 Q 21,8.5 22,8.5 L 23,8.5 Q 24,8.5 24,9 L 24,11 Z" fill="url(#highlight)" opacity="0.4" />
      </g>
    </svg>
  );
}
