import React, { useState, useMemo } from "react";
import { HeritageCard, HeritageSite } from "../molecules/HeritageCard";
import { SearchForm } from "../molecules/SearchForm";
import { Typography } from "../atoms/Typography";
import { Icon } from "../atoms/Icon";
import { Button } from "../atoms/Button";
import { Image } from "../atoms/Image";

interface HeritageGridProps {
  sites: HeritageSite[];
}

export const HeritageGrid: React.FC<HeritageGridProps> = ({ sites }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeSiteModal, setActiveSiteModal] = useState<HeritageSite | null>(null);

  // Available unique categories for filtering
  const categories = useMemo(() => {
    const cats = new Set(sites.map((s) => s.category));
    return Array.from(cats);
  }, [sites]);

  // Filtered sites based on user queries
  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      const matchesSearch =
        site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        site.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        site.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "all" ||
        site.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [sites, searchQuery, selectedCategory]);

  const handleSearchSubmit = (query: string, category: string) => {
    setSearchQuery(query);
    setSelectedCategory(category);
  };

  return (
    <section className="space-y-8" aria-label="Heritage Site Gallery">
      {/* Search and Filters Section */}
      <div className="w-full max-w-4xl mx-auto">
        <SearchForm
          categories={categories}
          onSearch={handleSearchSubmit}
          initialQuery={searchQuery}
          initialCategory={selectedCategory}
        />
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <Typography variant="h4" className="text-slate-800">
          {filteredSites.length} {filteredSites.length === 1 ? "Site" : "Sites"} Found
        </Typography>
        {selectedCategory !== "all" && (
          <span className="text-xs bg-teal-100 text-teal-800 font-bold px-3 py-1 rounded-full uppercase">
            Category: {selectedCategory}
          </span>
        )}
      </div>

      {/* Heritage Site Cards Responsive Grid */}
      {filteredSites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSites.map((site) => (
            <HeritageCard
              key={site.id}
              site={site}
              onExplore={(s) => setActiveSiteModal(s)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-4 bg-slate-50 border border-slate-200/50 rounded-2xl">
          <Icon name="compass" size={48} className="mx-auto text-slate-300 mb-4 animate-pulse" />
          <Typography variant="h3" className="text-slate-700 font-bold mb-2">
            No Heritage Sites Found
          </Typography>
          <Typography variant="body-sm" className="max-w-md mx-auto mb-6 text-slate-400">
            We couldn&apos;t find any sites matching &quot;{searchQuery}&quot;. Try adjusting your keywords or clearing the category filter.
          </Typography>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Accessible Detail Modal Overlay */}
      {activeSiteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl animate-scale-up max-h-[90vh] flex flex-col">
            {/* Modal Image Header */}
            <div className="relative h-64 md:h-80 w-full flex-shrink-0">
              <Image
                src={activeSiteModal.imageSrc}
                alt={`Landscape image of ${activeSiteModal.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={() => setActiveSiteModal(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white text-slate-800 hover:text-teal-600 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all active:scale-90"
                aria-label="Close details dialog"
              >
                <Icon name="close" size={20} />
              </button>

              {/* Title inside image header overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-amber-400 mb-1">
                  {activeSiteModal.category}
                </span>
                <Typography id="modal-title" variant="h2" className="text-white drop-shadow-md">
                  {activeSiteModal.name}
                </Typography>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              {/* Meta information tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-600">
                  <Icon name="pin" size={16} className="text-teal-600" />
                  <span className="text-xs font-semibold">Location:</span>
                  <span className="text-xs text-slate-500">{activeSiteModal.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Icon name="compass" size={16} className="text-teal-600" />
                  <span className="text-xs font-semibold">Coordinates:</span>
                  <span className="text-xs font-mono text-slate-500">{activeSiteModal.coordinates}</span>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="space-y-2">
                <Typography variant="h4" className="text-slate-800">
                  Historical & Cultural Overview
                </Typography>
                <Typography variant="body" className="text-slate-600">
                  {activeSiteModal.longDescription}
                </Typography>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <Typography variant="h4" className="text-slate-800">
                  Highlighted Features
                </Typography>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeSiteModal.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="inline-flex p-0.5 bg-teal-50 text-teal-600 rounded mt-0.5">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-6 border-t border-slate-100 flex-shrink-0 flex justify-end">
              <Button
                variant="primary"
                onClick={() => setActiveSiteModal(null)}
                className="w-full sm:w-auto"
              >
                Close Explore View
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

HeritageGrid.displayName = "HeritageGrid";
