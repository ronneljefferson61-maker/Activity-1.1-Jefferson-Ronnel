import React from "react";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "h1" | "h2" | "h3" | "h4" | "body" | "body-sm" | "caption";
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  children: React.ReactNode;
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body",
  as,
  children,
  className = "",
  ...props
}) => {
  // Map variant to default HTML element if not explicitly overridden by "as"
  const Component = as || (
    variant === "h1" ? "h1" :
    variant === "h2" ? "h2" :
    variant === "h3" ? "h3" :
    variant === "h4" ? "h4" : "p"
  );

  const styles = {
    h1: "text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight",
    h2: "text-2xl md:text-3xl font-bold tracking-tight text-slate-800 leading-snug",
    h3: "text-xl md:text-2xl font-bold text-slate-800 leading-snug",
    h4: "text-lg md:text-xl font-semibold text-slate-700 leading-normal",
    body: "text-base text-slate-600 leading-relaxed",
    "body-sm": "text-sm text-slate-500 leading-relaxed",
    caption: "text-xs font-medium uppercase tracking-wider text-slate-400",
  };

  return (
    <Component className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
};

Typography.displayName = "Typography";
