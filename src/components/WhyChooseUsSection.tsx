import { Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/mockListings';

const PILLAR_ICONS: Record<string, typeof Compass> = {
  discovery: Compass,
  guidance: ShieldCheck,
  options: Layers,
  service: Users,
};

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#E5E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#87683A] uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-tight text-balance mb-4">
            Practical Guidance Built Around Your Property Brief
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            Finding the right property in Lagos requires clear options, responsive communication, and attentive support at every step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] ?? Compass;
            return (
              <div
                key={pillar.id}
                className="bg-white border border-[#E5E0D7] rounded-sm p-6 sm:p-8 flex items-start gap-5"
              >
                <div className="w-11 h-11 rounded-sm bg-[#FAF9F6] border border-[#E5E0D7] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0B192C]" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-2">
                    {pillar.index}. {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
