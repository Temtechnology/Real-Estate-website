import { RotateCcw } from 'lucide-react';
import type { PropertyCategory, PropertyListing, SearchFilters } from '../types/property';
import { PropertyCard } from './PropertyCard';

interface FeaturedPropertiesProps {
  properties: PropertyListing[];
  filters: SearchFilters;
  onSelectCategory: (category: 'All' | PropertyCategory) => void;
  onResetFilters: () => void;
  onViewProperty: (property: PropertyListing) => void;
}

const FILTER_TABS: Array<'All' | PropertyCategory> = ['All', 'Buy', 'Rent', 'Shortlet'];

export function FeaturedProperties({
  properties,
  filters,
  onSelectCategory,
  onResetFilters,
  onViewProperty,
}: FeaturedPropertiesProps) {
  const hasActiveFilter =
    filters.category !== 'All' ||
    filters.location !== 'All' ||
    filters.propertyType !== 'All';

  return (
    <section id="properties" className="py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D7]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#87683A] uppercase mb-2">
              Featured Properties
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight text-balance">
              Curated Residential &amp; Short-Stay Opportunities in Lagos
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-1 bg-[#F3F0EA] p-1 rounded-sm border border-[#E5E0D7]"
              role="tablist"
              aria-label="Filter featured properties by category"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = filters.category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectCategory(tab)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] ${
                      isSelected
                        ? 'bg-[#0B192C] text-white'
                        : 'text-[#374151] hover:text-[#0B192C]'
                    }`}
                  >
                    {tab === 'All' ? 'All Listings' : tab}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#87683A] hover:text-[#0B192C] px-3 py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Clear Illustrative Content Notice */}
        <div className="mt-6 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4B5563] bg-[#F3F0EA] border border-[#E5E0D7] px-4 py-3 rounded-sm">
          <p>
            <span className="font-semibold text-[#0B192C]">Demonstration Listings:</span>{' '}
            All properties, locations, and Naira figures below are illustrative concept examples prepared for presentation, not verified Pheel Ok inventory.
          </p>
          <span className="font-medium text-[#0B192C] tabular-nums whitespace-nowrap shrink-0">
            Showing {properties.length} {properties.length === 1 ? 'listing' : 'listings'}
          </span>
        </div>

        {/* Property Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewProperty={onViewProperty}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E5E0D7] rounded-sm p-10 text-center max-w-xl mx-auto my-8">
            <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-2">
              No Matching Demonstration Listings
            </h3>
            <p className="text-sm text-[#4B5563] mb-6">
              Your current combination of category, location, and property type did not match any sample listings in this concept preview.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-6 py-2.5 rounded-sm transition-colors duration-150 cursor-pointer"
            >
              Show All Demonstration Properties
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
