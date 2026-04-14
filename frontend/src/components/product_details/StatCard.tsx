import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  isStar?: boolean;
}

export function StatCard({
  icon: Icon,
  value,
  label,
  isStar,
}: Readonly<StatCardProps>) {
  return (
    <div className="bg-[#0d0d0d] border border-zinc-900 p-8 flex flex-col items-center group hover:border-[#c5a059]/30 transition-all">
      <Icon
        size={28}
        className={`mb-4 text-[#c5a059] ${isStar ? "fill-[#c5a059]" : ""} group-hover:scale-110 transition-transform`}
      />
      <span className="text-4xl font-extralight text-white mb-2">{value}</span>
      <span className="text-[0.6rem] tracking-widest text-zinc-500 uppercase">
        {label}
      </span>
    </div>
  );
}
