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
        {/* Красный градиент */}
        <linearGradient id="wrenchRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="30%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FCD34D" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="wrenchRedDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#FFF" stopOpacity="0" />
        </linearGradient>
        <filter id="wrenchShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" floodColor="#78350F" floodOpacity="0.4" />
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

      {/* Левый ключ */}
      <g className="wrench-l" filter="url(#wrenchShadow)">
        <g transform="translate(24, 20) rotate(-25) scale(1.4)">
          <path d="M -3,-4 L -3,14 Q -3,16 -1,16 L 1,16 Q 3,16 3,14 L 3,-4 Z" fill="url(#wrenchRed)" />
          <path d="M -1,-3 L -1,13 Q -1,14 0,14 L 1,14 Q 2,14 2,13 L 2,-3 Z" fill="url(#highlight)" opacity="0.6" />
          <g stroke="#78350F" strokeWidth="0.3" opacity="0.5">
            <line x1="-2" y1="0" x2="-2" y2="14" />
            <line x1="-1" y1="0" x2="-1" y2="14" />
            <line x1="0" y1="0" x2="0" y2="14" />
            <line x1="1" y1="0" x2="1" y2="14" />
            <line x1="2" y1="0" x2="2" y2="14" />
          </g>
          <path d="M -6,-4 L -6,-10 Q -6,-13 -3,-13 L 3,-13 Q 6,-13 6,-10 L 6,-4 Z" fill="url(#wrenchRed)" />
          <path d="M -4,-4 L -4,-9 Q -4,-11 -2,-11 L 2,-11 Q 4,-11 4,-9 L 4,-4 Z" fill="url(#wrenchRedDark)" />
          <path d="M -6,-10 L -6,-13 Q -6,-14 -4,-14 L -3,-14 Q -2,-14 -2,-13 L -2,-10 Z" fill="url(#wrenchRed)" />
          <path d="M 6,-10 L 6,-13 Q 6,-14 4,-14 L 3,-14 Q 2,-14 2,-13 L 2,-10 Z" fill="url(#wrenchRed)" />
          <path d="M -3,-9 L -3,-12 Q -3,-12.5 -2,-12.5 L 2,-12.5 Q 3,-12.5 3,-12 L 3,-9 Z" fill="url(#highlight)" opacity="0.5" />
        </g>
      </g>

      {/* Правый ключ */}
      <g className="wrench-r" filter="url(#wrenchShadow)">
        <g transform="translate(36, 20) rotate(25) scale(1.4)">
          <path d="M -3,-4 L -3,14 Q -3,16 -1,16 L 1,16 Q 3,16 3,14 L 3,-4 Z" fill="url(#wrenchRed)" />
          <path d="M -1,-3 L -1,13 Q -1,14 0,14 L 1,14 Q 2,14 2,13 L 2,-3 Z" fill="url(#highlight)" opacity="0.6" />
          <g stroke="#78350F" strokeWidth="0.3" opacity="0.5">
            <line x1="-2" y1="0" x2="-2" y2="14" />
            <line x1="-1" y1="0" x2="-1" y2="14" />
            <line x1="0" y1="0" x2="0" y2="14" />
            <line x1="1" y1="0" x2="1" y2="14" />
            <line x1="2" y1="0" x2="2" y2="14" />
          </g>
          <path d="M -6,-4 L -6,-10 Q -6,-13 -3,-13 L 3,-13 Q 6,-13 6,-10 L 6,-4 Z" fill="url(#wrenchRed)" />
          <path d="M -4,-4 L -4,-9 Q -4,-11 -2,-11 L 2,-11 Q 4,-11 4,-9 L 4,-4 Z" fill="url(#wrenchRedDark)" />
          <path d="M -6,-10 L -6,-13 Q -6,-14 -4,-14 L -3,-14 Q -2,-14 -2,-13 L -2,-10 Z" fill="url(#wrenchRed)" />
          <path d="M 6,-10 L 6,-13 Q 6,-14 4,-14 L 3,-14 Q 2,-14 2,-13 L 2,-10 Z" fill="url(#wrenchRed)" />
          <path d="M -3,-9 L -3,-12 Q -3,-12.5 -2,-12.5 L 2,-12.5 Q 3,-12.5 3,-12 L 3,-9 Z" fill="url(#highlight)" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
