import { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { ABOUT_IMAGE_URL } from '../data/mockListings';

interface AboutSectionProps {
  onSpeakToAgent: () => void;
}

export function AboutSection({ onSpeakToAgent }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F3F0EA] border-y border-[#E5E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#87683A] uppercase mb-3">
              About Pheel Ok Homes &amp; Properties
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0B192C] leading-[1.12] text-balance mb-6">
              More Than Property. We&apos;re Helping You Find the Right Opportunity.
            </h2>

            <div className="space-y-4 text-base text-[#374151] leading-relaxed mb-8">
              <p>
                Pheel Ok Homes &amp; Properties is a Lagos real estate agency focused on connecting individuals, families, corporate tenants, and property investors with practical opportunities across the city.
              </p>
              <p>
                Our work spans residential and investment property sales, long-term rentals, serviced shortlet apartments, and straightforward real estate consultancy—helping clients evaluate options clearly and move forward with confidence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#DED8CD] mb-8">
              <div>
                <h3 className="text-sm font-semibold text-[#0B192C] mb-1">
                  Residential &amp; Commercial Focus
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  Curated options across Lagos Island and Mainland neighbourhoods.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0B192C] mb-1">
                  End-to-End Coordination
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  Guidance from initial brief through inspections and enquiries.
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onSpeakToAgent}
                className="inline-flex items-center gap-2 bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-6 py-3 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] focus-visible:ring-offset-2"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Architectural Photography Column (stretched cleanly to match text height) */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[400px] w-full overflow-hidden rounded-sm border border-[#DED8CD] bg-[#E5E0D7]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE_URL}
                  alt="Sunlit modern Lagos residential terrace and open-plan living space"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#0B192C]">
                  <Building2 className="w-10 h-10 text-[#87683A] mb-3" aria-hidden="true" />
                  <p className="font-display text-2xl font-semibold">
                    Pheel Ok Homes &amp; Properties
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
