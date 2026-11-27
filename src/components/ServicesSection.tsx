import { ArrowRight, Building, BriefcaseBusiness, CalendarCheck, Home } from 'lucide-react';
import { AGENCY_SERVICES } from '../data/mockListings';
import type { PropertyCategory } from '../types/property';

interface ServicesSectionProps {
  onExploreServiceCategory: (category: PropertyCategory) => void;
  onConsultancyEnquiry: () => void;
}

const SERVICE_ICONS: Record<string, typeof Home> = {
  'property-sales': Home,
  'property-rentals': Building,
  'shortlet-apartments': CalendarCheck,
  'real-estate-consultancy': BriefcaseBusiness,
};

export function ServicesSection({
  onExploreServiceCategory,
  onConsultancyEnquiry,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#87683A] uppercase mb-2">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight text-balance">
              Dedicated Real Estate Services Across Every Stage
            </h2>
          </div>
          <p className="text-sm text-[#4B5563] max-w-md">
            Whether purchasing a residence, securing a lease, booking a shortlet, or evaluating opportunities, our team provides structured support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENCY_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Home;
            return (
              <div
                key={service.id}
                className="bg-[#FAF9F6] border border-[#E5E0D7] rounded-sm p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#C6A670]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-sm bg-white border border-[#E5E0D7] flex items-center justify-center text-[#0B192C]">
                      <Icon className="w-5 h-5 text-[#87683A]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#87683A] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E0D7]">
                  <button
                    type="button"
                    onClick={() => {
                      if (service.targetCategory) {
                        onExploreServiceCategory(service.targetCategory);
                      } else {
                        onConsultancyEnquiry();
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B192C] hover:text-[#87683A] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A]"
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
