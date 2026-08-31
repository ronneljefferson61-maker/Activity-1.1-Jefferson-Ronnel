import React from "react";
import * as LucideIcons from "lucide-react";

export type IconType =
  | "search"
  | "pin"
  | "external-link"
  | "calendar"
  | "menu"
  | "close"
  | "arrow-right"
  | "arrow-left"
  | "sun"
  | "info"
  | "compass"
  | "anchor"
  | "flame";

interface IconProps {
  name: IconType;
  size?: number | string;
  color?: string;
  className?: string;
  ariaLabel?: string;
}

const iconMap: Record<IconType, React.ComponentType<any>> = {
  search: LucideIcons.Search,
  pin: LucideIcons.MapPin,
  "external-link": LucideIcons.ExternalLink,
  calendar: LucideIcons.Calendar,
  menu: LucideIcons.Menu,
  close: LucideIcons.X,
  "arrow-right": LucideIcons.ArrowRight,
  "arrow-left": LucideIcons.ArrowLeft,
  sun: LucideIcons.Sun,
  info: LucideIcons.Info,
  compass: LucideIcons.Compass,
  anchor: LucideIcons.Anchor,
  flame: LucideIcons.Flame,
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 20,
  color = "currentColor",
  className = "",
  ariaLabel,
}) => {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Icon component map.`);
    return null;
  }

  const isDecorative = !ariaLabel;

  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role={isDecorative ? undefined : "img"}
      aria-label={ariaLabel}
      aria-hidden={isDecorative ? true : undefined}
    >
      <IconComponent size={size} color={color} className="shrink-0" />
    </span>
  );
};

Icon.displayName = "Icon";
