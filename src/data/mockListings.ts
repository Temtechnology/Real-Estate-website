import type { AgencyService, PropertyListing, WhyChoosePillar } from '../types/property';
import heroVillaImg from '../assets/images/hero_lagos_villa_1795747220573.jpg';
import ikoyiDuplexImg from '../assets/images/prop_ikoyi_duplex_1795747220903.jpg';
import viPenthouseImg from '../assets/images/prop_vi_penthouse_1795747221799.jpg';
import lekkiTerraceImg from '../assets/images/prop_lekki_terrace_1795747221501.jpg';
import ekoAtlanticAptImg from '../assets/images/prop_eko_atlantic_apt_1795747222859.jpg';
import ikejaGraVillaImg from '../assets/images/prop_ikeja_gra_villa_1795747223502.jpg';
import oniruShortletImg from '../assets/images/prop_oniru_shortlet_1795747223462.jpg';

export const HERO_IMAGE_URL = heroVillaImg;
export const ABOUT_IMAGE_URL = viPenthouseImg;

export const WHATSAPP_BASE_URL = 'https://wa.me/2348000000000';

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const LAGOS_LOCATIONS = [
  'Ikoyi',
  'Victoria Island',
  'Lekki Phase 1',
  'Eko Atlantic',
  'Ikeja GRA',
  'Oniru',
] as const;

export const PROPERTY_TYPES = [
  'Detached Duplex',
  'Terrace Duplex',
  'Penthouse Suite',
  'Luxury Apartment',
  'Executive Residence',
  'Serviced Shortlet',
] as const;

export const ILLUSTRATIVE_PROPERTIES: PropertyListing[] = [
  {
    id: 'demo-ikoyi-duplex',
    title: 'Contemporary 5-Bedroom Detached Duplex',
    category: 'Buy',
    location: 'Old Ikoyi, Lagos',
    neighborhood: 'Ikoyi',
    propertyType: 'Detached Duplex',
    priceDisplay: '₦680,000,000',
    bedrooms: 5,
    bathrooms: 5,
    areaLabel: '620 sqm plot',
    imageUrl: ikoyiDuplexImg,
    imageAlt: 'Contemporary white and travertine five-bedroom detached duplex in Old Ikoyi, Lagos',
    summary:
      'Illustrative concept listing featuring double-height living areas, recessed balconies, private staff quarters, and paved compound parking in a serene residential enclave.',
    highlights: [
      'Private gated compound with covered parking',
      'Expansive floor-to-ceiling glazing and travertine facade',
      'Fitted modern kitchen and ensuite guest suite',
    ],
    isIllustrative: true,
  },
  {
    id: 'demo-lekki-terrace',
    title: 'Modern 4-Bedroom Terrace Residence',
    category: 'Buy',
    location: 'Lekki Phase 1, Lagos',
    neighborhood: 'Lekki Phase 1',
    propertyType: 'Terrace Duplex',
    priceDisplay: '₦295,000,000',
    bedrooms: 4,
    bathrooms: 4,
    areaLabel: '340 sqm',
    imageUrl: lekkiTerraceImg,
    imageAlt: 'Contemporary sand-toned terrace residences with bronze privacy screens in Lekki Phase 1, Lagos',
    summary:
      'Illustrative concept townhouse offering private balconies, dedicated forecourt parking, and contemporary finishes positioned near key Lekki commercial corridors.',
    highlights: [
      'Private balconies with architectural privacy screens',
      '24-hour estate security layout and paved driveway',
      'Spacious family lounge and ensuite bedrooms',
    ],
    isIllustrative: true,
  },
  {
    id: 'demo-eko-atlantic-apt',
    title: 'Ocean-View 3-Bedroom Sky Residence',
    category: 'Rent',
    location: 'Eko Atlantic City, Lagos',
    neighborhood: 'Eko Atlantic',
    propertyType: 'Luxury Apartment',
    priceDisplay: '₦48,000,000',
    pricePeriod: 'per annum',
    bedrooms: 3,
    bathrooms: 3,
    areaLabel: '285 sqm',
    imageUrl: ekoAtlanticAptImg,
    imageAlt: 'High-ceiling modern luxury apartment living room overlooking the Atlantic ocean in Eko Atlantic City',
    summary:
      'Illustrative rental residence designed with double-volume coastal glazing, warm oak paneling, and open-plan dining overlooking the Atlantic skyline.',
    highlights: [
      'Panoramic coastal horizon views',
      'Concierge reception and uninterrupted power infrastructure',
      'Open-plan living and dining layout',
    ],
    isIllustrative: true,
  },
  {
    id: 'demo-ikeja-gra-villa',
    title: 'Executive 5-Bedroom Garden Residence',
    category: 'Rent',
    location: 'Ikeja GRA, Lagos',
    neighborhood: 'Ikeja GRA',
    propertyType: 'Executive Residence',
    priceDisplay: '₦36,000,000',
    pricePeriod: 'per annum',
    bedrooms: 5,
    bathrooms: 5,
    areaLabel: '540 sqm',
    imageUrl: ikejaGraVillaImg,
    imageAlt: 'Executive detached garden villa in Ikeja GRA, Lagos with manicured lawn and dark bronze accents',
    summary:
      'Illustrative executive rental offering manicured lawns, private garage access, and convenient proximity to Murtala Muhammed International Airport and mainland business districts.',
    highlights: [
      'Landscaped private lawn and gated entrance',
      'Dual living rooms suitable for diplomatic or corporate lease',
      'Quiet tree-lined residential street',
    ],
    isIllustrative: true,
  },
  {
    id: 'demo-vi-penthouse',
    title: 'Atlantic Terrace 3-Bedroom Penthouse',
    category: 'Shortlet',
    location: 'Victoria Island, Lagos',
    neighborhood: 'Victoria Island',
    propertyType: 'Penthouse Suite',
    priceDisplay: '₦380,000',
    pricePeriod: 'per night',
    bedrooms: 3,
    bathrooms: 3,
    areaLabel: '260 sqm',
    imageUrl: viPenthouseImg,
    imageAlt: 'Luxury penthouse living space opening onto a landscaped ocean-view terrace in Victoria Island, Lagos',
    summary:
      'Illustrative short-stay penthouse concept featuring a wrap-around landscaped terrace, limestone floors, and seamless access to Victoria Island dining and corporate hubs.',
    highlights: [
      'Expansive furnished terrace overlooking the coastline',
      'Dedicated housekeeping and high-speed connectivity',
      'Flexible short-stay and executive booking terms',
    ],
    isIllustrative: true,
  },
  {
    id: 'demo-oniru-shortlet',
    title: 'Boutique 2-Bedroom Serviced Suite',
    category: 'Shortlet',
    location: 'Oniru, Victoria Island, Lagos',
    neighborhood: 'Oniru',
    propertyType: 'Serviced Shortlet',
    priceDisplay: '₦210,000',
    pricePeriod: 'per night',
    bedrooms: 2,
    bathrooms: 2,
    areaLabel: '145 sqm',
    imageUrl: oniruShortletImg,
    imageAlt: 'Warm sunlit boutique serviced shortlet bedroom and lounge suite in Oniru, Lagos',
    summary:
      'Illustrative serviced apartment tailored for business travellers and diaspora visitors seeking calm, turnkey accommodation close to Oniru and Lekki.',
    highlights: [
      'Turnkey furnished suite with boutique hospitality finishes',
      '24-hour power backup and estate access control',
      'Minutes from Victoria Island business districts',
    ],
    isIllustrative: true,
  },
];

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'property-sales',
    index: '01',
    title: 'Property Sales',
    description:
      'Structured acquisition support for residential homes, apartments, and investment properties across key Lagos neighbourhoods.',
    actionLabel: 'Browse Homes for Sale',
    targetCategory: 'Buy',
  },
  {
    id: 'property-rentals',
    index: '02',
    title: 'Property Rentals',
    description:
      'Curated residential and executive leasing options matched to your location preferences, household needs, and budget.',
    actionLabel: 'View Rental Listings',
    targetCategory: 'Rent',
  },
  {
    id: 'shortlet-apartments',
    index: '03',
    title: 'Shortlet Apartments',
    description:
      'Well-positioned, comfortable short-stay apartments for business travel, relocation stays, and family visits in Lagos.',
    actionLabel: 'Explore Shortlets',
    targetCategory: 'Shortlet',
  },
  {
    id: 'real-estate-consultancy',
    index: '04',
    title: 'Real Estate Consultancy',
    description:
      'Practical advisory to help buyers, tenants, and investors compare property opportunities and navigate local market decisions.',
    actionLabel: 'Request Consultation',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'discovery',
    index: '01',
    title: 'Property Discovery Assistance',
    description:
      'Focused shortlisting across Lagos neighbourhoods so you spend less time sifting through unsuitable listings and more time viewing relevant options.',
  },
  {
    id: 'guidance',
    index: '02',
    title: 'Professional Guidance',
    description:
      'Clear, responsive communication from your initial brief through property viewings, documentation checks, and next steps.',
  },
  {
    id: 'options',
    index: '03',
    title: 'Multiple Property Options',
    description:
      'Access across residential sales, long-term rentals, and serviced shortlets spanning Island and Mainland Lagos locations.',
  },
  {
    id: 'service',
    index: '04',
    title: 'Customer-Focused Service',
    description:
      'Direct coordination with an attentive advisor via phone, email, or WhatsApp tailored around your schedule and priorities.',
  },
];
