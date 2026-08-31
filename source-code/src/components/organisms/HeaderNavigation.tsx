import React, { useState } from "react";
import Link from "next/link";
import { NavigationItem } from "../molecules/NavigationItem";
import { Icon } from "../atoms/Icon";
import { Button } from "../atoms/Button";
import { Typography } from "../atoms/Typography";

interface HeaderNavigationProps {
  currentPath: string;
}

export const HeaderNavigation: React.FC<HeaderNavigationProps> = ({ currentPath }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Heritage Showcase", iconName: "compass" as const },
    { href: "/design-system", label: "Design System", iconName: "info" as const },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Brand area */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-1"
              aria-label="Pangasinan Heritage Showcase Homepage"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md shadow-teal-600/20">
                <Icon name="anchor" size={20} />
              </div>
              <div className="hidden sm:block">
                <Typography variant="h4" as="span" className="font-extrabold text-teal-800 text-base md:text-lg">
                  Pangasinan
                </Typography>
                <span className="block text-[10px] uppercase font-bold tracking-widest text-amber-600 -mt-1">
                  Heritage Showcase
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => (
              <NavigationItem
                key={item.href}
                href={item.href}
                label={item.label}
                iconName={item.iconName}
                isActive={currentPath === item.href}
              />
            ))}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <Button
              variant="text"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-teal-600 p-2"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close main menu" : "Open main menu"}
            >
              <Icon name={isMobileMenuOpen ? "close" : "menu"} size={24} />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-slate-100 bg-white shadow-inner animate-fade-in"
        >
          <div className="space-y-1 px-4 py-3">
            {navItems.map((item) => (
              <NavigationItem
                key={item.href}
                href={item.href}
                label={item.label}
                iconName={item.iconName}
                isActive={currentPath === item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full justify-start py-3"
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

HeaderNavigation.displayName = "HeaderNavigation";
