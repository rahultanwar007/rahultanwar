import {
  CalendarCheck,
  FileText,
  Globe,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import type { ServiceIconName } from "@/lib/content/services";

const SERVICE_ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Globe,
  SlidersHorizontal,
  FileText,
  Search,
  Sparkles,
  CalendarCheck,
  ShieldCheck,
};

const BADGE_SIZE_CLASSES = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-14 w-14",
} as const;

const ICON_SIZE_CLASSES = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
} as const;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = SERVICE_ICON_MAP[name];
  return <Icon className={cn("h-5 w-5", className)} aria-hidden="true" />;
}

export function IconBadge({
  iconName,
  icon: IconProp,
  size = "md",
  className,
}: {
  iconName?: ServiceIconName;
  icon?: LucideIcon;
  size?: keyof typeof BADGE_SIZE_CLASSES;
  className?: string;
}) {
  const ResolvedIcon = iconName ? SERVICE_ICON_MAP[iconName] : IconProp ?? Globe;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-terracotta/12 border border-terracotta/25 text-terracotta shrink-0 transition-transform duration-200 group-hover:scale-105",
        BADGE_SIZE_CLASSES[size],
        className
      )}
      aria-hidden="true"
    >
      <ResolvedIcon className={ICON_SIZE_CLASSES[size]} />
    </span>
  );
}
