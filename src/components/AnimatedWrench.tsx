export default function AnimatedWrench({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <style>{`
        @keyframes wrench-turn {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg); }
          50% { transform: rotate(10deg); }
          75% { transform: rotate(-5deg); }
        }
        .wrench-anim {
          transform-origin: 15px 15px;
          animation: wrench-turn 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .wrench-anim { animation: none; }
        }
      `}</style>
      {/* Wrench body */}
      <g className="wrench-anim">
        <path d="M14.7 6.3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        <path d="m18 10 1.5 1.5c1.3 1.3 1.5 3.4.5 4.9l-1.6 1.6c-1 1-2.5 1-3.5 0L6 7.4c-1-1-1-2.5 0-3.5L7.6 2.4c1.4-1 3.5-.8 4.9.5L14 4.5" />
        <path d="M9.5 13.5 14 18" />
      </g>
    </svg>
  );
}
