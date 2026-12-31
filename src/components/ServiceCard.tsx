"use client";

import { useState } from "react";
import type { Service } from "@/app/types";
import {
  ClipboardList,
  Search,
  Snowflake,
  Settings,
  Cpu,
  AlertTriangle,
  Truck,
  ChevronDown,
} from "lucide-react";
import AnimatedWrench from "@/components/AnimatedWrench";

type Props = {
  service: Service;
};

const iconMap: Record<string, React.ReactNode> = {
  wrench: <AnimatedWrench className="w-16 h-16" />,
  clipboard: <ClipboardList className="w-8 h-8" strokeWidth={1.5} />,
  search: <Search className="w-8 h-8" strokeWidth={1.5} />,
  snowflake: <Snowflake className="w-8 h-8" strokeWidth={1.5} />,
  gear: <Settings className="w-8 h-8" strokeWidth={1.5} />,
  cpu: <Cpu className="w-8 h-8" strokeWidth={1.5} />,
  alert: <AlertTriangle className="w-8 h-8" strokeWidth={1.5} />,
  truck: <Truck className="w-8 h-8" strokeWidth={1.5} />,
};

export default function ServiceCard({ service }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      id={service.id}
      className="group bg-white rounded-2xl p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 flex flex-col border border-slate-100 hover:border-primary-200 relative overflow-hidden"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        {/* Icon */}
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 text-primary-500 group-hover:from-primary-500 group-hover:to-accent-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-primary-500/20 mb-5 transform group-hover:scale-110">
          {iconMap[service.icon] || iconMap.wrench}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{service.title}</h3>

        {/* Short description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-grow group-hover:text-slate-600 transition-colors">
          {service.shortDesc}
        </p>

        {/* Brands */}
        {service.brands && service.brands.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {service.brands.map((brand) => (
              <span
                key={brand}
                className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700 rounded-full border border-primary-100"
              >
                {brand}
              </span>
            ))}
          </div>
        )}

        {/* Expandable section */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors mt-2 group/btn"
          aria-expanded={expanded}
        >
          {expanded ? "Свернуть" : "Подробнее"}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            } group-hover/btn:scale-110`}
            strokeWidth={2}
          />
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ${
            expanded ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line border-t border-slate-100 pt-4">
            {service.fullDesc}
          </div>
        </div>
      </div>
    </div>
  );
}
