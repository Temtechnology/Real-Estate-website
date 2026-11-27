import { ArrowRight, MessageSquare } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/mockListings';

interface HeroSectionProps {
  onExploreProperties: () => void;
  onSpeakToAgent: () => void;
}

export function HeroSection({ onExploreProperties, onSpeakToAgent }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#0B192C] text-white overflow-hidden"
    >
      {/* Background Architectural Photograph with Fallback Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B192C] via-[#132844] to-[#1D395E]">
        <img
          src={HERO_IMAGE_URL}
          alt="Luxury contemporary residential villa with infinity pool at twilight in Lagos, Nigeria"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring 4.5:1+ contrast across text area */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07111E]/92 via-[#0B192C]/75 to-[#0B192C]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07111E]/70 via-transparent to-[#07111E]/25"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-24 sm:pb-36 lg:pt-28 lg:pb-40">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-[#D8BA84] mb-4">
            Lagos Residential &amp; Investment Real Estate
          </p>

          <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-white text-balance mb-6">
            Find a Place to Call Home. Discover Property Opportunities.
          </h1>

          <p className="text-base sm:text-lg text-[#E6E8EC] leading-relaxed max-w-2xl mb-9">
            Your trusted partner for property sales, rentals, shortlets and real estate opportunities in Lagos.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProperties}
              className="inline-flex items-center justify-center gap-2.5 bg-[#A17F4D] hover:bg-[#8D6E40] text-white text-sm sm:text-base font-medium px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BA84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C]"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onSpeakToAgent}
              className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/18 border border-white/40 text-white text-sm sm:text-base font-medium px-6 py-3.5 rounded-sm backdrop-blur-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C]"
            >
              <MessageSquare className="w-4 h-4 text-[#D8BA84]" aria-hidden="true" />
              <span>Speak to an Agent</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
