"use client";

import { useState, useEffect } from "react";

export default function AnimatedSplash() {
  const [isVisible, setIsVisible] = useState(true);
  const [stage, setStage] = useState(0); // 0: logo appear, 1: text appear, 2: fade out

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 500);
    const t2 = setTimeout(() => setStage(2), 2000);
    const t3 = setTimeout(() => setIsVisible(false), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900 flex items-center justify-center transition-opacity duration-700 ${
        stage === 2 ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow"
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Center content */}
      <div className="relative text-center">
        {/* Logo icon */}
        <div
          className={`transition-all duration-700 ${
            stage >= 1
              ? "opacity-100 scale-100 rotate-0"
              : "opacity-0 scale-50 -rotate-180"
          }`}
        >
          <svg
            className="w-32 h-32 lg:w-40 lg:h-40 mx-auto text-white drop-shadow-2xl"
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
              className="fill-primary-400/30 stroke-white"
              strokeWidth="1.5"
            />
            <path
              d="M2 14h32"
              className="stroke-white"
              strokeWidth="1.5"
            />
            <path
              d="M10 8v20"
              className="stroke-white"
              strokeWidth="1.5"
            />
            <path
              d="M18 4v4M14 3l2 2 2-2"
              className="stroke-white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="26" cy="20" r="3" className="fill-white" />
          </svg>
        </div>

        {/* Company name */}
        <div
          className={`mt-6 transition-all duration-700 ${
            stage >= 1
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="text-3xl lg:text-5xl font-bold text-white tracking-wide">
            ТопХолодСервис
          </h1>
        </div>

        {/* Tagline */}
        <div
          className={`mt-3 transition-all duration-700 ${
            stage >= 1
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-sm lg:text-base text-primary-200 tracking-widest uppercase">
            Современный. Премиальный. Доступный.
          </p>
        </div>

        {/* Loading bar */}
        <div className="mt-8 w-48 h-0.5 bg-white/20 rounded-full mx-auto overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-300"
            style={{
              width: stage === 0 ? "30%" : stage === 1 ? "70%" : "100%",
            }}
          />
        </div>
      </div>

      {/* Bottom text */}
      <div
        className={`absolute bottom-12 left-0 right-0 text-center transition-all duration-700 ${
          stage >= 1
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4"
        }`}
      >
        <p className="text-xs text-primary-300/60 tracking-wider">
          Профессиональный ремонт рефконтейнеров
        </p>
      </div>
    </div>
  );
}
