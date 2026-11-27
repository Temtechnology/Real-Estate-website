import { useEffect } from 'react';
import { Check, MapPin, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../data/mockListings';
import type { PropertyListing } from '../types/property';

interface PropertyDetailModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onEnquireProperty: (property: PropertyListing) => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  onEnquireProperty,
}: PropertyDetailModalProps) {
  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [property, onClose]);

  if (!property) return null;

  const whatsappHref = buildWhatsAppLink(
    `Hello Pheel Ok Homes & Properties, I am interested in the illustrative ${property.category.toLowerCase()} listing "${property.title}" in ${property.location}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07111E]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5E0D7] rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#E5E0D7] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#87683A]">
            <span>{property.category}</span>
            <span aria-hidden="true" className="text-[#C6BEB2]">
              ·
            </span>
            <span className="text-[#4B5563]">{property.propertyType}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#4B5563] hover:text-[#0B192C] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Property Image */}
        <div className="aspect-[16/9] w-full bg-[#EFECE6] overflow-hidden">
          <img
            src={property.imageUrl}
            alt={property.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#EFECE6]">
            <div>
              <h2
                id="property-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-tight mb-2"
              >
                {property.title}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-sm text-[#4B5563]">
                <MapPin className="w-4 h-4 text-[#87683A]" aria-hidden="true" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="sm:text-right shrink-0">
              <p className="text-2xl font-semibold text-[#0B192C] tabular-nums">
                {property.priceDisplay}
                {property.pricePeriod ? (
                  <span className="text-xs font-normal text-[#4B5563] ml-1">
                    / {property.pricePeriod}
                  </span>
                ) : null}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Illustrative concept price
              </p>
            </div>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-4 bg-[#FAF9F6] border border-[#E5E0D7] rounded-sm p-4 text-center">
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Bedrooms</p>
              <p className="text-base font-semibold text-[#0B192C] tabular-nums">
                {property.bedrooms}
              </p>
            </div>
            <div className="border-x border-[#E5E0D7]">
              <p className="text-xs text-[#6B7280] mb-1">Bathrooms</p>
              <p className="text-base font-semibold text-[#0B192C] tabular-nums">
                {property.bathrooms}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Approximate Size</p>
              <p className="text-base font-semibold text-[#0B192C] tabular-nums">
                {property.areaLabel}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#0B192C] mb-2">
              Property Overview
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed">
              {property.summary}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#0B192C] mb-3">
              Key Highlights
            </h3>
            <ul className="space-y-2">
              {property.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#374151]"
                >
                  <Check
                    className="w-4 h-4 text-[#87683A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concept Note */}
          <div className="bg-[#F3F0EA] border border-[#E5E0D7] rounded-sm p-4 text-xs text-[#4B5563]">
            <strong className="text-[#0B192C]">Concept Notice:</strong> This listing is an illustrative demonstration item created for this website concept, not a verified current Pheel Ok Homes &amp; Properties listing.
          </div>

          {/* Modal Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onEnquireProperty(property)}
              className="flex-1 sm:flex-none bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-6 py-3 rounded-sm transition-colors duration-150 cursor-pointer"
            >
              Request Viewing / Info
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 border border-[#DDD7CC] hover:border-[#0B192C] text-[#0B192C] text-sm font-medium px-6 py-3 rounded-sm transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4 text-[#87683A]" aria-hidden="true" />
              <span>Enquire via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
