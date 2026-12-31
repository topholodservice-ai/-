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
        {/* Металлический градиент для рукоятки */}
        <linearGradient id="wrenchHandle" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B95A5" />
          <stop offset="25%" stopColor="#C8CED8" />
          <stop offset="50%" stopColor="#E8ECF2" />
          <stop offset="75%" stopColor="#C8CED8" />
          <stop offset="100%" stopColor="#8B95A5" />
        </linearGradient>
        {/* Градиент для головки */}
        <linearGradient id="wrenchHead" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D0D5DD" />
          <stop offset="30%" stopColor="#F0F2F5" />
          <stop offset="70%" stopColor="#B8BFC8" />
          <stop offset="100%" stopColor="#9AA3B0" />
        </linearGradient>
        {/* Тень для объёма */}
        <filter id="wrenchShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" floodColor="#000" floodOpacity="0.25" />
        </filter>
        {/* Блик */}
        <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF" stopOpacity="0.6" />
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
        .spark:nth-child(1) { --tx: -3px; --ty: -4px; animation-delay: 0.3s; }
        .spark:nth-child(2) { --tx: 2px; --ty: -5px; animation-delay: 0.5s; }
        .spark:nth-child(3) { --tx: -4px; --ty: -2px; animation-delay: 0.7s; }
        .spark:nth-child(4) { --tx: 3px; --ty: -3px; animation-delay: 0.4s; }
        .spark:nth-child(5) { --tx: -2px; --ty: -6px; animation-delay: 0.6s; }
        .spark:nth-child(6) { --tx: 4px; --ty: -4px; animation-delay: 0.8s; }
        .spark:nth-child(7) { --tx: -5px; --ty: -1px; animation-delay: 0.35s; }
        .spark:nth-child(8) { --tx: 1px; --ty: -5px; animation-delay: 0.55s; }

        @keyframes spark-glow {
          0%, 100% { opacity: 0; }
          20%, 80% { opacity: 1; }
        }
        .spark-glow {
          animation: spark-glow 0.6s ease-in-out infinite;
          opacity: 0;
        }
        .spark-glow:nth-child(1) { animation-delay: 0.3s; }
        .spark-glow:nth-child(2) { animation-delay: 0.5s; }
        .spark-glow:nth-child(3) { animation-delay: 0.7s; }
        .spark-glow:nth-child(4) { animation-delay: 0.4s; }
        .spark-glow:nth-child(5) { animation-delay: 0.6s; }
        .spark-glow:nth-child(6) { animation-delay: 0.8s; }
        .spark-glow:nth-child(7) { animation-delay: 0.35s; }
        .spark-glow:nth-child(8) { animation-delay: 0.55s; }

        @media (prefers-reduced-motion: reduce) {
          .wrench-anim, .spark, .spark-glow { animation: none; }
        }
      `}</style>

      {/* Искры (точка контакта - верхний левый угол головки) */}
      <g className="spark-glow" fill="#FFD700" opacity="0.6">
        <circle cx="13" cy="13" r="1.2" />
        <circle cx="14" cy="12" r="1" />
        <circle cx="12" cy="14" r="0.8" />
        <circle cx="15" cy="13" r="0.9" />
        <circle cx="13" cy="15" r="0.7" />
        <circle cx="14" cy="14" r="1.1" />
        <circle cx="12" cy="13" r="0.6" />
        <circle cx="15" cy="14" r="0.8" />
      </g>

      <g className="wrench-anim" filter="url(#wrenchShadow)">
        {/* Рукоятка */}
        <rect x="19" y="16" width="2" height="12" rx="0.5" fill="url(#wrenchHandle)" />
        
        {/* Рифление на рукоятке */}
        <line x1="19" y1="18" x2="21" y2="18" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="19.5" x2="21" y2="19.5" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="21" x2="21" y2="21" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="22.5" x2="21" y2="22.5" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="24" x2="21" y2="24" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />
        <line x1="19" y1="25.5" x2="21" y2="25.5" stroke="#6B7585" strokeWidth="0.3" opacity="0.5" />

        {/* Блик на рукоятке */}
        <rect x="19.5" y="16" width="0.5" height="12" rx="0.25" fill="url(#highlight)" />

        {/* Головка ключа (нижняя часть) */}
        <path d="M 16 16 Q 16 15 17 15 L 21 15 Q 22 15 22 16 L 22 18 Q 22 19 21 19 L 17 19 Q 16 19 16 18 Z" fill="url(#wrenchHead)" />
        
        {/* Верхняя часть головки с прорезью */}
        <path d="M 16 15 Q 16 13.5 17 13.5 L 21 13.5 Q 22.5 13.5 22.5 15 L 22.5 16.5 Q 22.5 17 22 17 L 16 17 Q 15.5 17 15.5 16.5 L 15.5 15 Q 15.5 14 16 14.5 Z" fill="url(#wrenchHead)" />
        
        {/* Прорезь в головке */}
        <rect x="19" y="13.5" width="1" height="3.5" rx="0.3" fill="#5A6370" />
        
        {/* Внутренняя тень прорези */}
        <rect x="19.1" y="13.6" width="0.8" height="3.3" rx="0.2" fill="#3A4250" opacity="0.6" />

        {/* Блик на головке */}
        <path d="M 17 14 L 20 14 L 20 16.5 L 17 16.5 Z" fill="url(#highlight)" opacity="0.4" />

        {/* Точки крепления/заклёпки */}
        <circle cx="17.5" cy="15" r="0.3" fill="#7A8390" />
        <circle cx="20.5" cy="15" r="0.3" fill="#7A8390" />
      </g>
    </svg>
  );
}
