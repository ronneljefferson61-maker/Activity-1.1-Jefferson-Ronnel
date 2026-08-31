"use client";

import React from "react";
import { HeaderNavigation } from "../components/organisms/HeaderNavigation";
import { HeritageGrid } from "../components/organisms/HeritageGrid";
import { heritageSites } from "../data/heritageSites";
import { Typography } from "../components/atoms/Typography";
import { Icon } from "../components/atoms/Icon";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Accessible Header Navigation */}
      <HeaderNavigation currentPath="/" />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Interactive Hero Banner Section */}
        <section
          className="relative bg-teal-900 text-white overflow-hidden py-16 md:py-24"
          aria-labelledby="hero-title"
        >
          {/* Decorative geometric patterns */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400 via-teal-900 to-slate-950" />
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-amber-500 rounded-full blur-3xl opacity-20" />
          <div className="absolute -top-8 -left-8 w-64 h-64 bg-teal-500 rounded-full blur-3xl opacity-20" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold bg-amber-500 text-teal-950 uppercase tracking-widest mx-auto">
              <Icon name="sun" size={12} className="text-amber-950" />
              Official Provincial Digital Initiative
            </span>

            <Typography
              id="hero-title"
              variant="h1"
              as="h1"
              className="text-white max-w-4xl mx-auto drop-shadow-sm font-extrabold text-4xl sm:text-5xl lg:text-6xl"
            >
              Pangasinan Heritage <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-teal-200">
                Digital Showcase
              </span>
            </Typography>

            <Typography variant="body" className="text-teal-100 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl">
              Discover the historic landmarks, natural wonders, and cultural treasures of Pangasinan. Built with high performance and accessibility in mind.
            </Typography>
          </div>
        </section>

        {/* Heritage Sites Grid and Interactive Filter Area */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="space-y-2 mb-10 text-center md:text-left">
            <Typography variant="h2" as="h2">
              Explore Our Destinations
            </Typography>
            <Typography variant="body" className="text-slate-500 max-w-xl">
              Browse through our selection of historic sites, beaches, and natural therapeutic escapes. Select any site to read historical contexts and details.
            </Typography>
          </div>

          <HeritageGrid sites={heritageSites} />
        </section>
      </main>

      {/* Page Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 text-slate-400" aria-label="Provincial Footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
                <Icon name="anchor" size={16} />
              </div>
              <span className="font-extrabold text-white text-sm tracking-wider uppercase">
                Pangasinan Provincial Tourism Office
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="text-slate-500">Instructor:</span>
              <span className="text-amber-400">Reynaldo Molano</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Pangasinan Provincial Tourism. All rights reserved.</p>
            <p>Designed to comply with WCAG 2.1 AA Web Standards.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
