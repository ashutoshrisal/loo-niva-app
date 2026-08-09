'use client';

import CountUp from "react-countup";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: "blue" | "green";
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  accent = "blue",
}: StatCardProps) {
const colors =
    accent === "blue"
      ? {
          bg: "bg-brand-blue/10 dark:bg-brand-blue/20",
          icon: "text-brand-blue dark:text-blue-300",
          border: "border-slate-200",
          glow: "hover:shadow-[#1E3A8A]/10",
        }
      : {
          bg: "bg-brand-green/10 dark:bg-brand-green/20",
          icon: "text-brand-green dark:text-emerald-300",
          border: "border-slate-200",
          glow: "hover:shadow-[#0F766E]/10",
        };

return (
<div
      className={`
        group
        cursor-pointer
        bg-white dark:bg-slate-800/70
        rounded-2xl
        p-5
        border
        ${colors.border}
        dark:border-slate-700
        shadow-card
        hover:shadow-lg
        ${colors.glow}
        hover:-translate-y-1
        transition-all
        duration-500
      `}
    >
      <div className="flex items-center justify-between">

        <div
          className={`
            w-12
            h-12
            rounded-xl
            flex
            items-center
            justify-center
            ${colors.bg}
            transition-transform
            duration-500
            group-hover:rotate-6
            group-hover:scale-110
          `}
        >
          <Icon className={colors.icon} size={24} />
        </div>

        <ArrowUpRight
          size={18}
          className="text-slate-300 dark:text-slate-600 group-hover:text-slate-500 transition"
        />
      </div>

      <h2 className="text-3xl font-extrabold mt-4 text-slate-800 dark:text-white">

        {typeof value === "number" ? (
          <CountUp
            end={value}
            duration={2}
            separator=","
          />
        ) : (
          value
        )}

      </h2>

      <p className="text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
        {label}
      </p>

      <p className="text-sm text-[#0F766E] dark:text-emerald-400 mt-2.5 font-semibold">
        ↑ Updated today
      </p>

    </div>
  );
}
