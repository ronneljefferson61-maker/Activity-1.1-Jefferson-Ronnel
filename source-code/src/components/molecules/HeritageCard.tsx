import React from "react";
import { Image } from "../atoms/Image";
import { Typography } from "../atoms/Typography";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";

export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  category: string;
  description: string;
  longDescription: string;
  imageSrc: string;
  established?: string;
  features: string[];
  coordinates: string;
}

interface HeritageCardProps {
  site: HeritageSite;
  onExplore: (site: HeritageSite) => void;
}

export const HeritageCard: React.FC<HeritageCardProps> = ({ site, onExplore }) => {
  // Select matching icon for category
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "nature":
      case "beach":
        return "anchor" as const;
      case "historical":
      case "monument":
        return "compass" as const;
      case "adventure":
      case "recreation":
        return "flame" as const;
      default:
        return "info" as const;
    }
  };

  return (
    <article className="group flex flex-col h-full bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm transition-all duration-350 hover:shadow-xl hover:-translate-y-1">
      {/* Visual Image container with Category Badge */}
      <div className="relative h-56 w-full">
        <Image
          src={site.imageSrc}
          alt={`Scenic view of ${site.name}`}
          fill
          className="object-cover"
          containerClassName="h-full w-full"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 text-teal-800 shadow-md backdrop-blur-sm uppercase tracking-wider">
            <Icon name={getCategoryIcon(site.category)} size={12} className="text-teal-600" />
            {site.category}
          </span>
        </div>
      </div>

      {/* Details Container */}
      <div className="flex flex-col flex-1 p-6">
        {/* Location Badge */}
        <div className="flex items-center gap-1 text-slate-400 mb-2">
          <Icon name="pin" size={14} className="text-teal-500" />
          <Typography variant="caption" className="text-slate-500">
            {site.location}
          </Typography>
        </div>

        {/* Title */}
        <Typography variant="h3" as="h3" className="mb-2 group-hover:text-teal-600 transition-colors duration-250 line-clamp-1">
          {site.name}
        </Typography>

        {/* Description */}
        <Typography variant="body-sm" className="mb-6 line-clamp-3 text-slate-500 flex-1">
          {site.description}
        </Typography>

        {/* Details and CTAs */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          {site.established && (
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
              <Icon name="calendar" size={12} />
              <span>Est. {site.established}</span>
            </div>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExplore(site)}
            rightIcon={<Icon name="arrow-right" size={14} className="transition-transform duration-200 group-hover/btn:translate-x-1" />}
            className="group/btn ml-auto"
            aria-label={`Explore more details about ${site.name}`}
          >
            Explore
          </Button>
        </div>
      </div>
    </article>
  );
};

HeritageCard.displayName = "HeritageCard";
