export default function AnimatedWrench({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 60 40"
      width="48"
      height="32"
      className={className}
    >
      <defs>
        <filter id="wrenchShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" floodColor="#92400E" floodOpacity="0.4" />
        </filter>
      </defs>

      <style>{`
        @keyframes clack-left {
          0%, 100% { transform: rotate(0deg); }
          15%      { transform: rotate(10deg); }
          30%      { transform: rotate(-2deg); }
          45%      { transform: rotate(0deg); }
        }
        @keyframes clack-right {
          0%, 100% { transform: rotate(0deg); }
          15%      { transform: rotate(-10deg); }
          30%      { transform: rotate(2deg); }
          45%      { transform: rotate(0deg); }
        }
        @keyframes spark-burst {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(0);
          }
        }
        .wrench-l {
          transform-origin: 24px 20px;
          animation: clack-left 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .wrench-r {
          transform-origin: 36px 20px;
          animation: clack-right 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .spark {
          animation: spark-burst 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
          opacity: 0;
        }
        .spark:nth-child(1)  { --tx: -4px; --ty: -6px; animation-delay: 0.24s; }
        .spark:nth-child(2)  { --tx: 3px;  --ty: -7px; animation-delay: 0.26s; }
        .spark:nth-child(3)  { --tx: -5px; --ty: -4px; animation-delay: 0.28s; }
        .spark:nth-child(4)  { --tx: 4px;  --ty: -6px; animation-delay: 0.25s; }
        .spark:nth-child(5)  { --tx: -3px; --ty: -8px; animation-delay: 0.27s; }
        .spark:nth-child(6)  { --tx: 5px;  --ty: -5px; animation-delay: 0.29s; }
        .spark:nth-child(7)  { --tx: -6px; --ty: -3px; animation-delay: 0.23s; }
        .spark:nth-child(8)  { --tx: 4px;  --ty: -7px; animation-delay: 0.30s; }
        .spark:nth-child(9)  { --tx: -5px; --ty: -6px; animation-delay: 0.26s; }
        .spark:nth-child(10) { --tx: 6px;  --ty: -8px; animation-delay: 0.28s; }
        .spark:nth-child(11) { --tx: -2px; --ty: -7px; animation-delay: 0.24s; }
        .spark:nth-child(12) { --tx: 7px;  --ty: -4px; animation-delay: 0.31s; }
        .spark:nth-child(13) { --tx: -7px; --ty: -5px; animation-delay: 0.25s; }
        .spark:nth-child(14) { --tx: 2px;  --ty: -9px; animation-delay: 0.27s; }
        .spark:nth-child(15) { --tx: -4px; --ty: -3px; animation-delay: 0.29s; }
        .spark:nth-child(16) { --tx: 5px;  --ty: -7px; animation-delay: 0.23s; }

        @media (prefers-reduced-motion: reduce) {
          .wrench-l, .wrench-r, .spark { animation: none; }
        }
      `}</style>

      {/* Искры в точке удара */}
      <g className="spark">
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.5" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.4" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.5" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.4" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.5" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.4" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.5" fill="#FFA500" />
        <circle cx="30" cy="18" r="0.6" fill="#FFD700" />
        <circle cx="30" cy="18" r="0.4" fill="#FFA500" />
      </g>

      {/* Левый торцевой ключ */}
      <g className="wrench-l" filter="url(#wrenchShadow)">
        <g transform="translate(24, 20) rotate(-25) scale(1.4)">
          {/* Рукоятка */}
          <rect x="-3" y="-2" width="6" height="16" rx="1" fill="#F59E0B" />
          {/* Насечки на рукоятке */}
          <g stroke="#D97706" strokeWidth="0.3" opacity="0.6">
            <line x1="-2.5" y1="0" x2="2.5" y2="0" />
            <line x1="-2.5" y1="2" x2="2.5" y2="2" />
            <line x1="-2.5" y1="4" x2="2.5" y2="4" />
            <line x1="-2.5" y1="6" x2="2.5" y2="6" />
            <line x1="-2.5" y1="8" x2="2.5" y2="8" />
            <line x1="-2.5" y1="10" x2="2.5" y2="10" />
            <line x1="-2.5" y1="12" x2="2.5" y2="12" />
          </g>
          {/* Цилиндрическая головка */}
          <circle cx="0" cy="-5.5" r="5" fill="#F59E0B" />
          {/* Шестигранное отверстие */}
          <polygon points="0,-8.5 2.6,-7 2.6,-4 0,-2.5 -2.6,-4 -2.6,-7" fill="#D97706" />
          {/* Блик на головке */}
          <path d="M -3,-9.5 A 5 5 0 0 1 3,-9.5" fill="none" stroke="#FDE68A" strokeWidth="0.5" opacity="0.5" />
        </g>
      </g>

      {/* Правый торцевой ключ */}
      <g className="wrench-r" filter="url(#wrenchShadow)">
        <g transform="translate(36, 20) rotate(25) scale(1.4)">
          {/* Рукоятка */}
          <rect x="-3" y="-2" width="6" height="16" rx="1" fill="#F59E0B" />
          {/* Насечки на рукоятке */}
          <g stroke="#D97706" strokeWidth="0.3" opacity="0.6">
            <line x1="-2.5" y1="0" x2="2.5" y2="0" />
            <line x1="-2.5" y1="2" x2="2.5" y2="2" />
            <line x1="-2.5" y1="4" x2="2.5" y2="4" />
            <line x1="-2.5" y1="6" x2="2.5" y2="6" />
            <line x1="-2.5" y1="8" x2="2.5" y2="8" />
            <line x1="-2.5" y1="10" x2="2.5" y2="10" />
            <line x1="-2.5" y1="12" x2="2.5" y2="12" />
          </g>
          {/* Цилиндрическая головка */}
          <circle cx="0" cy="-5.5" r="5" fill="#F59E0B" />
          {/* Шестигранное отверстие */}
          <polygon points="0,-8.5 2.6,-7 2.6,-4 0,-2.5 -2.6,-4 -2.6,-7" fill="#D97706" />
          {/* Блик на головке */}
          <path d="M -3,-9.5 A 5 5 0 0 1 3,-9.5" fill="none" stroke="#FDE68A" strokeWidth="0.5" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
