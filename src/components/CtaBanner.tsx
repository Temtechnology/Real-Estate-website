import { Mail, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/mockListings';

interface CtaBannerProps {
  onContactTeam: () => void;
}

export function CtaBanner({ onContactTeam }: CtaBannerProps) {
  const whatsappHref = buildWhatsAppLink(
    'Hello Pheel Ok Homes & Properties, I would like to enquire about property opportunities in Lagos.'
  );

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#0B192C] text-white border-t border-[#1D395E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#1D395E] bg-[#10233D] rounded-sm px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D8BA84] uppercase mb-3">
              Start Your Property Search
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white leading-tight text-balance mb-4">
              Ready to Find Your Next Property?
            </h2>
            <p className="text-base sm:text-lg text-[#D8DCE3] leading-relaxed">
              Let&apos;s help you explore your next property opportunity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onContactTeam}
              className="inline-flex items-center justify-center gap-2.5 bg-[#A17F4D] hover:bg-[#8D6E40] text-white text-sm sm:text-base font-medium px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BA84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10233D]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact Our Team</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white text-[#0B192C] hover:bg-[#F3F0EA] text-sm sm:text-base font-medium px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#10233D]"
            >
              <MessageCircle className="w-4 h-4 text-[#0B192C]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
