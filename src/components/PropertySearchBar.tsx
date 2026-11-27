import { Search, MapPin, Building2 } from 'lucide-react';
import { LAGOS_LOCATIONS, PROPERTY_TYPES } from '../data/mockListings';
import type { PropertyCategory, SearchFilters } from '../types/property';

interface PropertySearchBarProps {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  onSearchSubmit: () => void;
}

const CATEGORIES: Array<'All' | PropertyCategory> = ['All', 'Buy', 'Rent', 'Shortlet'];

export function PropertySearchBar({
  filters,
  onChange,
  onSearchSubmit,
}: PropertySearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      aria-label="Property search"
      id="property-search"
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E5E0D7] shadow-[0_18px_45px_-18px_rgba(11,25,44,0.18)] rounded-sm p-5 sm:p-6 lg:p-7"
      >
        {/* Top Row: Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#EFECE6]">
          <div className="flex items-center gap-1.5 bg-[#F3F0EA] p-1 rounded-sm" role="group" aria-label="Property category">
            {CATEGORIES.map((category) => {
              const isActive = filters.category === category;
              const label = category === 'All' ? 'All Categories' : category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onChange({ ...filters, category })}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] ${
                    isActive
                      ? 'bg-[#0B192C] text-white shadow-xs'
                      : 'text-[#374151] hover:text-[#0B192C]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#6B7280]">
            Front-end search demonstration across Lagos neighbourhoods
          </p>
        </div>

        {/* Search Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Category Select (accessible mirror / quick select on narrow screens or form flow) */}
          <div className="md:col-span-3">
            <label
              htmlFor="search-category"
              className="block text-xs font-medium text-[#4B5563] mb-1.5"
            >
              Property Category
            </label>
            <select
              id="search-category"
              value={filters.category}
              onChange={(e) =>
                onChange({
                  ...filters,
                  category: e.target.value as 'All' | PropertyCategory,
                })
              }
              className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] font-medium focus:outline-none focus:border-[#0B192C] focus:ring-1 focus:ring-[#0B192C]"
            >
              <option value="All">All (Buy, Rent &amp; Shortlet)</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
              <option value="Shortlet">Shortlet</option>
            </select>
          </div>

          {/* Location Select */}
          <div className="md:col-span-3">
            <label
              htmlFor="search-location"
              className="block text-xs font-medium text-[#4B5563] mb-1.5"
            >
              Location
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-[#87683A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="search-location"
                value={filters.location}
                onChange={(e) => onChange({ ...filters, location: e.target.value })}
                className="w-full h-11 pl-10 pr-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] font-medium focus:outline-none focus:border-[#0B192C] focus:ring-1 focus:ring-[#0B192C]"
              >
                <option value="All">All Lagos Locations</option>
                {LAGOS_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Property Type Select */}
          <div className="md:col-span-4">
            <label
              htmlFor="search-type"
              className="block text-xs font-medium text-[#4B5563] mb-1.5"
            >
              Property Type
            </label>
            <div className="relative">
              <Building2
                className="w-4 h-4 text-[#87683A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="search-type"
                value={filters.propertyType}
                onChange={(e) => onChange({ ...filters, propertyType: e.target.value })}
                className="w-full h-11 pl-10 pr-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] font-medium focus:outline-none focus:border-[#0B192C] focus:ring-1 focus:ring-[#0B192C]"
              >
                <option value="All">All Property Types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] focus-visible:ring-offset-2"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
