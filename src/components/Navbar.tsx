import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PropertyCategory } from '../types/property';

interface NavbarProps {
  onSelectCategory: (category: 'All' | PropertyCategory) => void;
  onFindProperty: () => void;
}

export function Navbar({ onSelectCategory, onFindProperty }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCategoryNav = (category: 'All' | PropertyCategory, targetId: string) => {
    onSelectCategory(category);
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSectionNav = (targetId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSectionNav('home');
          }}
          className="inline-flex items-center gap-2.5 text-[#0B192C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] rounded-sm"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#87683A]"
          >
            <path
              d="M3 20V9.5L12 3L21 9.5V20"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="square"
            />
            <path
              d="M8.5 20V13H15.5V20"
              stroke="#0B192C"
              strokeWidth="1.6"
              strokeLinecap="square"
            />
            <path d="M2 20H22" stroke="#0B192C" strokeWidth="1.6" />
          </svg>
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0B192C]">
            Pheel Ok Homes &amp; Properties
          </span>
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#374151]"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('home');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('All', 'properties');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Properties
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Buy', 'properties');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Buy
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Rent', 'properties');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Rent
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Shortlet', 'properties');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Shortlets
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('about');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            About Us
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('contact');
            }}
            className="py-1 border-b border-transparent hover:border-[#87683A] hover:text-[#0B192C] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onFindProperty();
            }}
            className="hidden sm:inline-flex items-center justify-center bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-5 py-2.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A] focus-visible:ring-offset-2"
          >
            Find a Property
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87683A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-t border-[#E5E0D7] px-4 py-4 space-y-1">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('home');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Home
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('All', 'properties');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Properties
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Buy', 'properties');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Buy
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Rent', 'properties');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Rent
          </a>
          <a
            href="#properties"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('Shortlet', 'properties');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Shortlets
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('about');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            About Us
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('contact');
            }}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-[#0B192C] hover:bg-[#F3F0EA] rounded-sm"
          >
            Contact
          </a>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onFindProperty();
              }}
              className="w-full min-h-[44px] bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-5 py-2.5 rounded-sm transition-colors duration-150"
            >
              Find a Property
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
