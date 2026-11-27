import { Mail, MapPin, Phone } from 'lucide-react';
import { AGENCY_SERVICES } from '../data/mockListings';
import type { PropertyCategory } from '../types/property';

interface FooterProps {
  onSelectCategory: (category: 'All' | PropertyCategory) => void;
  onContactTeam: (preselectedService?: string) => void;
}

export function Footer({ onSelectCategory, onContactTeam }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#07111E] text-[#D8DCE3] border-t border-[#162842]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#162842]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-flex items-center gap-2.5 text-white"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#C6A670]"
              >
                <path
                  d="M3 20V9.5L12 3L21 9.5V20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
                <path
                  d="M8.5 20V13H15.5V20"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
                <path d="M2 20H22" stroke="#FFFFFF" strokeWidth="1.6" />
              </svg>
              <span className="font-display text-2xl font-semibold tracking-tight text-white">
                Pheel Ok Homes &amp; Properties
              </span>
            </a>

            <p className="text-sm text-[#A5B0BF] leading-relaxed max-w-sm">
              Your trusted partner for property sales, rentals, shortlets, and real estate opportunities in Lagos, Nigeria.
            </p>

            {/* Social Media Placeholders */}
            <div className="pt-2">
              <p className="text-xs font-medium text-[#8B97A8] mb-3">
                Social Channels (Placeholder Links)
              </p>
              <div className="flex items-center gap-3">
                {[
                  { label: 'Instagram', short: 'IG' },
                  { label: 'LinkedIn', short: 'IN' },
                  { label: 'X (Twitter)', short: 'X' },
                  { label: 'Facebook', short: 'FB' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#contact"
                    aria-label={`${social.label} placeholder link`}
                    onClick={(e) => {
                      e.preventDefault();
                      onContactTeam();
                    }}
                    className="w-9 h-9 rounded-sm border border-[#1E3352] hover:border-[#C6A670] text-xs font-medium text-[#D8DCE3] hover:text-white flex items-center justify-center transition-colors duration-150"
                  >
                    {social.short}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('home');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('All');
                    scrollTo('properties');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Properties
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('Buy');
                    scrollTo('properties');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Buy
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('Rent');
                    scrollTo('properties');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Rent
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('Shortlet');
                    scrollTo('properties');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Shortlets
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('about');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                  className="text-[#A5B0BF] hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {AGENCY_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (service.targetCategory) {
                        onSelectCategory(service.targetCategory);
                        scrollTo('properties');
                      } else {
                        onContactTeam(service.title);
                      }
                    }}
                    className="text-left text-[#A5B0BF] hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              Contact Information (Placeholders)
            </h3>
            <ul className="space-y-3.5 text-sm text-[#A5B0BF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A670] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Lagos Office Address Placeholder, Victoria Island / Lekki, Lagos</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A670] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+234 (0) 800 000 0000 (Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A670] shrink-0" aria-hidden="true" />
                <span>enquiries@pheelokhomes-demo.ng (Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8B97A8]">
          <p>
            &copy; {new Date().getFullYear()} Pheel Ok Homes &amp; Properties. All rights reserved.
          </p>
          <p>
            Website redesign concept prepared by Temperate Digital. Listings shown are illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}
