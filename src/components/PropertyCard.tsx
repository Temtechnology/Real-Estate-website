import { useState } from 'react';
import { ArrowUpRight, Building2, MapPin } from 'lucide-react';
import type { PropertyListing } from '../types/property';

interface PropertyCardProps {
  property: PropertyListing;
  onViewProperty: (property: PropertyListing) => void;
}

export function PropertyCard({ property, onViewProperty }: PropertyCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-white border border-[#E5E0D7] rounded-sm overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_32px_-16px_rgba(11,25,44,0.18)]">
      {/* 4:3 Architectural Image Frame with Resilient Fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
        {!imageError ? (
          <img
            src={property.imageUrl}
            alt={property.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F0EA] to-[#E5E0D7] text-[#0B192C]">
            <Building2 className="w-8 h-8 text-[#87683A] mb-2" aria-hidden="true" />
            <span className="text-sm font-medium">{property.title}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Clean Unboxed Metadata (Zero Pill Sandwiches) */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#87683A] mb-2">
          <span>{property.category}</span>
          <span aria-hidden="true" className="text-[#C6BEB2]">
            ·
          </span>
          <span className="text-[#4B5563]">{property.propertyType}</span>
        </div>

        <h3 className="font-display text-2xl font-semibold text-[#0B192C] leading-snug mb-2">
          {property.title}
        </h3>

        <p className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] mb-4">
          <MapPin className="w-3.5 h-3.5 text-[#87683A] shrink-0" aria-hidden="true" />
          <span>{property.location}</span>
        </p>

        {/* Quiet Specs Line */}
        <p className="text-xs text-[#6B7280] tabular-nums mb-5">
          {property.bedrooms} Bedrooms · {property.bathrooms} Bathrooms · {property.areaLabel}
        </p>

        {/* Price + Action Footer */}
        <div className="mt-auto pt-4 border-t border-[#EFECE6] flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-[#0B192C] tabular-nums leading-tight">
              {property.priceDisplay}
              {property.pricePeriod ? (
                <span className="text-xs font-normal text-[#4B5563] ml-1">
                  / {property.pricePeriod}
                </span>
              ) : null}
            </p>
            <p className="text-[11px] text-[#6B7280] mt-0.5">
              Illustrative concept price
            </p>
          </div>

          <button
            type="button"
            onClick={() => onViewProperty(property)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B192C] hover:text-[#87683A] border border-[#DDD7CC] hover:border-[#87683A] px-4 py-2 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A]"
          >
            <span>View Property</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
