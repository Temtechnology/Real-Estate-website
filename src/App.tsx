import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CtaBanner } from './components/CtaBanner';
import { EnquiryModal } from './components/EnquiryModal';
import { FeaturedProperties } from './components/FeaturedProperties';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PropertySearchBar } from './components/PropertySearchBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ILLUSTRATIVE_PROPERTIES } from './data/mockListings';
import type { PropertyCategory, PropertyListing, SearchFilters } from './types/property';

const DEFAULT_FILTERS: SearchFilters = {
  category: 'All',
  location: 'All',
  propertyType: 'All',
};

export default function App() {
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('General Property Enquiry');

  const filteredProperties = useMemo(() => {
    return ILLUSTRATIVE_PROPERTIES.filter((item) => {
      if (filters.category !== 'All' && item.category !== filters.category) {
        return false;
      }
      if (filters.location !== 'All' && item.neighborhood !== filters.location) {
        return false;
      }
      if (filters.propertyType !== 'All' && item.propertyType !== filters.propertyType) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: 'All' | PropertyCategory) => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleExploreServiceCategory = (category: PropertyCategory) => {
    setFilters({ ...DEFAULT_FILTERS, category });
    scrollToElement('properties');
  };

  const handleOpenEnquiry = (subject = 'General Property Enquiry') => {
    setEnquirySubject(subject);
    setEnquiryOpen(true);
  };

  const handleEnquireProperty = (property: PropertyListing) => {
    setSelectedProperty(null);
    handleOpenEnquiry(`${property.category}: ${property.title} (${property.location})`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141E2B]">
      <Navbar
        onSelectCategory={handleSelectCategory}
        onFindProperty={() => scrollToElement('property-search')}
      />

      <main className="flex-1">
        <HeroSection
          onExploreProperties={() => scrollToElement('properties')}
          onSpeakToAgent={() => handleOpenEnquiry('Speak to a Lagos Property Advisor')}
        />

        <PropertySearchBar
          filters={filters}
          onChange={setFilters}
          onSearchSubmit={() => scrollToElement('properties')}
        />

        <FeaturedProperties
          properties={filteredProperties}
          filters={filters}
          onSelectCategory={handleSelectCategory}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onViewProperty={setSelectedProperty}
        />

        <AboutSection
          onSpeakToAgent={() => handleOpenEnquiry('Agency Advisory Enquiry')}
        />

        <ServicesSection
          onExploreServiceCategory={handleExploreServiceCategory}
          onConsultancyEnquiry={() => handleOpenEnquiry('Real Estate Consultancy')}
        />

        <WhyChooseUsSection />

        <CtaBanner
          onContactTeam={() => handleOpenEnquiry('Property Opportunity Enquiry')}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onContactTeam={(service) =>
          handleOpenEnquiry(service ? `${service} Enquiry` : 'General Property Enquiry')
        }
      />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onEnquireProperty={handleEnquireProperty}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        initialSubject={enquirySubject}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
