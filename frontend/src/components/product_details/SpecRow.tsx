import type { LucideIcon } from "lucide-react";

interface SpecRowProps {
  label: string;
  value: string;
  icon: LucideIcon;
  capitalize?: boolean;
}

export function SpecRow({
  label,
  value,
  icon: Icon,
  capitalize,
}: Readonly<SpecRowProps>) {
  return (
    <div className="flex justify-between items-center py-4 border-b border-zinc-900/50 hover:bg-zinc-800/20 transition-colors px-2">
      <span className="text-zinc-500 text-sm flex items-center gap-3">
        <Icon size={16} className="text-[#c5a059]" /> {label}
      </span>
      <span
        className={`text-zinc-200 text-sm ${capitalize ? "capitalize" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
