import type { Advantage } from "@/app/types";
import {
  Clock,
  BadgeCheck,
  Settings,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import AnimatedWrench from "@/components/AnimatedWrench";

type Props = {
  advantage: Advantage;
  index: number;
};

const iconMap: Record<string, React.ReactNode> = {
  clock: <Clock className="w-14 h-14" strokeWidth={1.5} />,
  badge: <BadgeCheck className="w-14 h-14" strokeWidth={1.5} />,
  parts: <Settings className="w-14 h-14" strokeWidth={1.5} />,
  shield: <ShieldCheck className="w-14 h-14" strokeWidth={1.5} />,
  wrench: <AnimatedWrench className="w-14 h-14" />,
  cycle: <RefreshCw className="w-14 h-14" strokeWidth={1.5} />,
};

export default function AdvantageCard({ advantage, index }: Props) {
  return (
    <div
      className="group relative bg-white rounded-2xl p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 border border-slate-100 hover:border-primary-200"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 text-primary-500 group-hover:from-primary-500 group-hover:to-accent-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-primary-500/20 mb-5 transform group-hover:scale-110">
          {iconMap[advantage.icon] || iconMap.wrench}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{advantage.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">{advantage.desc}</p>
      </div>
    </div>
  );
}
