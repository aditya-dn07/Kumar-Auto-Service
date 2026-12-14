import { CarFront, ClipboardCheck, Paintbrush, Truck } from "lucide-react";

export function ServiceIcon({ type, size = 34, className = "" }: { type: string; size?: number; className?: string }) {
  if (type === "tyre") return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <ellipse cx="20" cy="20" rx="12" ry="16" transform="rotate(30 20 20)" />
      <ellipse cx="20" cy="20" rx="6" ry="11" transform="rotate(30 20 20)" />
      <path d="m12 7 4 3M8 13l4 2M7 20l4 1m-2 7 4-1m2 7 3-3m7 2-1-4m7-2-4-2m6-6-4-1m1-7-4 1m-2-6-2 4" />
    </svg>
  );
  const Icon = type === "paint" ? Paintbrush : type === "car" ? CarFront : type === "truck" ? Truck : ClipboardCheck;
  return <Icon size={size} strokeWidth={1.5} className={className} aria-hidden="true" />;
}
