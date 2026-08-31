import React from "react";
import Link from "next/link";
import { Icon, IconType } from "../atoms/Icon";

interface NavigationItemProps {
  href: string;
  label: string;
  isActive?: boolean;
  iconName?: IconType;
  onClick?: () => void;
  className?: string;
}

export const NavigationItem: React.FC<NavigationItemProps> = ({
  href,
  label,
  isActive = false,
  iconName,
  onClick,
  className = "",
}) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
        isActive
          ? "text-teal-600 bg-teal-50/70"
          : "text-slate-600 hover:text-teal-600 hover:bg-slate-50"
      } ${className}`}
      aria-current={isActive ? "page" : undefined}
    >
      {iconName && (
        <Icon
          name={iconName}
          size={16}
          className={`transition-transform duration-200 group-hover:scale-110 ${
            isActive ? "text-teal-600" : "text-slate-400 group-hover:text-teal-600"
          }`}
        />
      )}
      <span>{label}</span>
      
      {/* Sliding Underline Micro-animation for Desktop */}
      <span
        className={`absolute bottom-0 left-3 right-3 h-[2px] bg-teal-600 transform scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100 ${
          isActive ? "scale-x-100" : ""
        }`}
      />
    </Link>
  );
};

NavigationItem.displayName = "NavigationItem";
