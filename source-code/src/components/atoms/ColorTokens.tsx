import React, { useState } from "react";

interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  description: string;
  type: "primary" | "secondary" | "neutral" | "functional";
}

export const ColorTokens: React.FC = () => {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const tokens: ColorToken[] = [
    {
      name: "Heritage Teal (Primary)",
      variable: "bg-teal-600",
      hex: "#0d9488",
      description: "Represents the coastal waters of Alaminos' Hundred Islands and Bolinao.",
      type: "primary",
    },
    {
      name: "Deep Ocean (Teal Dark)",
      variable: "bg-teal-800",
      hex: "#115e59",
      description: "Used for dark headings, headers, and emphasis.",
      type: "primary",
    },
    {
      name: "Sea Foam (Teal Light)",
      variable: "bg-teal-50",
      hex: "#f0fdfa",
      description: "Background light highlights, active navigation items.",
      type: "primary",
    },
    {
      name: "Sunlit Gold (Secondary)",
      variable: "bg-amber-500",
      hex: "#f59e0b",
      description: "Represents the sun, sand, and warmth of Pangasinan.",
      type: "secondary",
    },
    {
      name: "Lighthouse Clay",
      variable: "bg-amber-700",
      hex: "#b45309",
      description: "Action buttons, warnings, and brick-textured badges.",
      type: "secondary",
    },
    {
      name: "Slate Dark (Charcoal)",
      variable: "bg-slate-900",
      hex: "#0f172a",
      description: "Primary typography color and dark interfaces.",
      type: "neutral",
    },
    {
      name: "Slate Medium (Muted Text)",
      variable: "bg-slate-500",
      hex: "#64748b",
      description: "Secondary text, icons, and borders.",
      type: "neutral",
    },
    {
      name: "Slate Light (Background)",
      variable: "bg-slate-50",
      hex: "#f8fafc",
      description: "Primary page background and section styling.",
      type: "neutral",
    },
    {
      name: "Accessible Border",
      variable: "border-slate-200",
      hex: "#e2e8f0",
      description: "Subtle borders separating components.",
      type: "neutral",
    },
  ];

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedToken(hex);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {tokens.map((token) => (
        <div
          key={token.hex}
          onClick={() => copyToClipboard(token.hex)}
          className="group relative cursor-pointer border border-slate-200 rounded-xl bg-white p-4 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          role="button"
          tabIndex={0}
          aria-label={`Copy hex code ${token.hex} for ${token.name}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              copyToClipboard(token.hex);
            }
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-lg border border-black/5 flex-shrink-0 shadow-inner"
              style={{ backgroundColor: token.hex }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-800 truncate">{token.name}</p>
              <code className="text-xs text-teal-600 font-mono font-bold block mt-0.5">{token.hex}</code>
              <code className="text-[10px] text-slate-400 font-mono block">{token.variable}</code>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500 leading-normal">{token.description}</p>
          
          {copiedToken === token.hex && (
            <div className="absolute inset-0 flex items-center justify-center bg-teal-600/90 text-white font-semibold text-xs rounded-xl backdrop-blur-sm transition-all duration-200">
              Copied!
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

ColorTokens.displayName = "ColorTokens";
