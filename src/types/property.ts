export type PropertyCategory = 'Buy' | 'Rent' | 'Shortlet';

export interface PropertyListing {
  id: string;
  title: string;
  category: PropertyCategory;
  location: string;
  neighborhood: string;
  propertyType: string;
  priceDisplay: string;
  pricePeriod?: string;
  bedrooms: number;
  bathrooms: number;
  areaLabel: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  isIllustrative: true;
}

export interface SearchFilters {
  category: 'All' | PropertyCategory;
  location: string;
  propertyType: string;
}

export interface AgencyService {
  id: string;
  index: string;
  title: string;
  description: string;
  actionLabel: string;
  targetCategory?: PropertyCategory;
}

export interface WhyChoosePillar {
  id: string;
  index: string;
  title: string;
  description: string;
}
