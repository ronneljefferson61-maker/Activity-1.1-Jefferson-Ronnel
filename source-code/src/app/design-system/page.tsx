"use client";

import React from "react";
import { HeaderNavigation } from "../../components/organisms/HeaderNavigation";
import { ColorTokens } from "../../components/atoms/ColorTokens";
import { Typography } from "../../components/atoms/Typography";
import { Button } from "../../components/atoms/Button";
import { Icon, IconType } from "../../components/atoms/Icon";
import { Image } from "../../components/atoms/Image";
import { NavigationItem } from "../../components/molecules/NavigationItem";
import { SearchForm } from "../../components/molecules/SearchForm";
import { HeritageCard } from "../../components/molecules/HeritageCard";
import { heritageSites } from "../../data/heritageSites";

export default function DesignSystem() {
  const dummySite = heritageSites[0];
  const allIcons: IconType[] = [
    "search",
    "pin",
    "external-link",
    "calendar",
    "menu",
    "close",
    "arrow-right",
    "arrow-left",
    "sun",
    "info",
    "compass",
    "anchor",
    "flame"
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <HeaderNavigation currentPath="/design-system" />

      {/* Main Layout Container */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Design System Header */}
        <section className="border-b border-slate-200 pb-8 space-y-4">
          <Typography variant="caption" className="text-teal-600 font-bold">
            Brad Frost&apos;s Methodology
          </Typography>
          <Typography variant="h1" as="h1" className="text-slate-900 font-extrabold text-4xl">
            Atomic Design System Manual
          </Typography>
          <Typography variant="body" className="max-w-3xl text-slate-500">
            This document outlines the modular hierarchy built for the Pangasinan Heritage Digital Showcase. Each component is structured to support accessibility (WCAG 2.1 AA), responsive layouts, and lighting-fast load times on 3G/4G connections.
          </Typography>
        </section>

        {/* ======================================================== */}
        {/* LEVEL 1: ATOMS */}
        {/* ======================================================== */}
        <section className="space-y-10">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <div className="bg-teal-600 text-white font-black text-sm px-3 py-1 rounded-md">Atoms</div>
            <Typography variant="h2" as="h2" className="text-2xl font-bold">Level 1: Basic Building Blocks</Typography>
          </div>

          {/* Color Swatches */}
          <div className="space-y-4">
            <Typography variant="h3" as="h3">Color Tokens</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Our color palette is curated to match the coastal atmosphere of Pangasinan. Click any card to copy its HEX value.
            </Typography>
            <ColorTokens />
          </div>

          {/* Typography Scale */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Typography Scale</Typography>
            <Typography variant="body-sm" className="text-slate-500 mb-4">
              Semantic headings and body text scales using the Inter font family.
            </Typography>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">h1 (Page Title)</span>
                <Typography variant="h1" className="flex-1 md:pl-20">The Pangasinan Heritage Showcase</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">h2 (Section Title)</span>
                <Typography variant="h2" className="flex-1 md:pl-20">Explore Our Destinations</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">h3 (Card / Subsection)</span>
                <Typography variant="h3" className="flex-1 md:pl-20">Bolinao Lighthouse</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">h4 (Component Title)</span>
                <Typography variant="h4" className="flex-1 md:pl-20">Historical & Cultural Overview</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">body (Standard Text)</span>
                <Typography variant="body" className="flex-1 md:pl-20">A cluster of 124 mushroom-shaped islands scattered in the turquoise waters of the Lingayen Gulf...</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-mono font-bold text-slate-400">body-sm (Sub-text)</span>
                <Typography variant="body-sm" className="flex-1 md:pl-20">Located in Cape Bolinao, established in 1905, designed for extreme durability.</Typography>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between">
                <span className="text-xs font-mono font-bold text-slate-400">caption (Meta details)</span>
                <Typography variant="caption" className="flex-1 md:pl-20">Alaminos City, Pangasinan</Typography>
              </div>
            </div>
          </div>

          {/* Button Variants */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Interactive Buttons</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Interactive button states supporting variants, sizes, loading spinners, and disabled states.
            </Typography>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary Action</Button>
                <Button variant="outline">Outline Border</Button>
                <Button variant="text">Text Button</Button>
              </div>
              <div className="flex flex-wrap gap-4 items-center border-t border-slate-100 pt-6">
                <Button variant="primary" size="sm">Small Size</Button>
                <Button variant="primary" size="md">Medium (Default)</Button>
                <Button variant="primary" size="lg">Large Scale</Button>
              </div>
              <div className="flex flex-wrap gap-4 items-center border-t border-slate-100 pt-6">
                <Button variant="primary" isLoading>Loading State</Button>
                <Button variant="primary" disabled>Disabled State</Button>
                <Button variant="outline" leftIcon={<Icon name="compass" size={14} />}>With Left Icon</Button>
                <Button variant="outline" rightIcon={<Icon name="arrow-right" size={14} />}>With Right Icon</Button>
              </div>
            </div>
          </div>

          {/* Icon Set */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Aria-Accessible Icons</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Vector SVG icons with responsive scaling and screen-reader accessibility configs.
            </Typography>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-4">
              {allIcons.map((ico) => (
                <div key={ico} className="flex flex-col items-center justify-center p-4 border border-slate-100 rounded-xl bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-200">
                  <Icon name={ico} size={24} className="text-teal-600 mb-2" />
                  <code className="text-[10px] text-slate-500 font-mono">{ico}</code>
                </div>
              ))}
            </div>
          </div>

          {/* Images with loaders */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Image Loader with Skeleton & Fallback</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Optimized lazy loading wrapper. If an image url fails or breaks, a local fallback placeholder replaces it gracefully.
            </Typography>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-400 block mb-2">Valid Image Target</span>
                <div className="relative h-48 w-full rounded-xl overflow-hidden">
                  <Image src="/images/hundred-islands.jpg" alt="Hundred Islands" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-400 block mb-2">Broken Image Target (Forces Fallback UI)</span>
                <div className="relative h-48 w-full rounded-xl overflow-hidden">
                  <Image src="/images/broken-path.jpg" alt="Broken Link" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* LEVEL 2: MOLECULES */}
        {/* ======================================================== */}
        <section className="space-y-10 pt-8 border-t border-slate-200">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <div className="bg-teal-600 text-white font-black text-sm px-3 py-1 rounded-md">Molecules</div>
            <Typography variant="h2" as="h2" className="text-2xl font-bold">Level 2: Compound Elements</Typography>
          </div>

          {/* Navigation Items */}
          <div className="space-y-4">
            <Typography variant="h3" as="h3">Navigation Item Link</Typography>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-wrap gap-4 items-center">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Standard Link</span>
                <NavigationItem href="#" label="Bolinao Lighthouse" iconName="compass" isActive={false} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Active Link State</span>
                <NavigationItem href="#" label="Hundred Islands" iconName="anchor" isActive={true} />
              </div>
            </div>
          </div>

          {/* Search form component */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Search & Filter Form</Typography>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <SearchForm
                categories={["Nature", "Historical", "Adventure"]}
                onSearch={(q, c) => alert(`Form submitted with query: "${q}" and category: "${c}"`)}
              />
            </div>
          </div>

          {/* Heritage Card Component */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Heritage Media Card</Typography>
            <div className="max-w-md">
              <HeritageCard
                site={dummySite}
                onExplore={(site) => alert(`Explore button clicked for site: ${site.name}`)}
              />
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* LEVEL 3: ORGANISMS */}
        {/* ======================================================== */}
        <section className="space-y-10 pt-8 border-t border-slate-200">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <div className="bg-teal-600 text-white font-black text-sm px-3 py-1 rounded-md">Organisms</div>
            <Typography variant="h2" as="h2" className="text-2xl font-bold">Level 3: Layout Modules</Typography>
          </div>

          <div className="space-y-4">
            <Typography variant="h3" as="h3">Header Navigation Navbar</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Combines logo branding, page navigation list, and toggle triggers into a unified navigation bar header. (See top of the current page layout).
            </Typography>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-100">
            <Typography variant="h3" as="h3">Interactive Grid Organizer</Typography>
            <Typography variant="body-sm" className="text-slate-500">
              Houses dynamic state filtering logic, card assembly grids, empty result sets, and modal popup drawers. (Demonstrated on the homepage).
            </Typography>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-slate-400 mt-20" aria-label="Provincial Footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Pangasinan Provincial Tourism. Brad Frost Atomic Design System Manual.</p>
        </div>
      </footer>
    </div>
  );
}
