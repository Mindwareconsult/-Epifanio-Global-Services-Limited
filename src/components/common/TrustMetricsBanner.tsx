import {
  ShieldCheck,
  Flame,
  Award,
  Umbrella,
  CheckCircle2,
  Droplets
} from 'lucide-react';

interface TrustMetricsBannerProps {
  title?: string;
  subtitle?: string;
  className?: string;
  compact?: boolean;
}

export default function TrustMetricsBanner({
  title = 'Built on Proven Waterproofing Standards',
  subtitle = 'Delivering dependable roof waterproofing and moisture protection across residential, commercial, and industrial buildings in Lagos.',
  className = '',
  compact = false
}: TrustMetricsBannerProps) {
  const pillars = [
    {
      id: 'quality-materials',
      title: 'QUALITY MATERIALS',
      detail: 'Proven bituminous sheet membranes, primers, and detailing products selected for durability against tropical rain and sun.',
      icon: ShieldCheck,
      tag: 'Verified Systems'
    },
    {
      id: 'expert-installation',
      title: 'EXPERT INSTALLATION',
      detail: 'Controlled torch-applied bonding, careful lap sealing, and watertight finishing around parapets, roof outlets, and joints.',
      icon: Flame,
      tag: 'Torch-Applied Craft'
    },
    {
      id: 'professional-workmanship',
      title: 'PROFESSIONAL WORKMANSHIP',
      detail: 'Methodical surface preparation, clean site execution, and solutions tailored to the specific condition of your roof.',
      icon: Award,
      tag: 'Skilled Crew'
    },
    {
      id: 'lasting-protection',
      title: 'LASTING PROTECTION',
      detail: 'Reliable defence against water penetration, active roof leaks, and long-term structural dampness.',
      icon: Umbrella,
      tag: 'Durable Results'
    }
  ];

  return (
    <section className={`bg-[#F8FAFC] border-y border-[#D3DCE5] relative ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {!compact && (
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#D3DCE5] text-[11px] font-tech text-[#082757] uppercase tracking-wider font-bold rounded-sm mb-3">
              <Droplets className="w-3.5 h-3.5 text-[#315E8C]" />
              <span>Why Choose Epifanio Global Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase text-[#082757] tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-[#4F575B] mt-2 font-sans leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* 4 Qualitative Trust Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white border border-[#D3DCE5] hover:border-[#315E8C] transition-all duration-200 rounded-sm p-6 flex flex-col justify-between group shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-[#082757] group-hover:bg-[#F9DA14] transition-colors" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757] group-hover:bg-[#082757] group-hover:text-[#F9DA14] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-tech uppercase tracking-wider px-2 py-0.5 bg-[#F8FAFC] border border-[#D3DCE5] text-[#315E8C] rounded-sm font-bold">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold uppercase text-[#082757] leading-tight">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4F575B] mt-2.5 leading-relaxed font-sans">
                    {pillar.detail}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#D3DCE5] flex items-center gap-1.5 text-[11px] font-tech text-[#315E8C] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#082757] flex-shrink-0" />
                  <span>Epifanio Service Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Value Strip */}
        <div className="mt-8 pt-6 border-t border-[#D3DCE5] flex flex-wrap items-center justify-between gap-4 text-xs font-tech text-[#4F575B]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#082757]" />
            <span>Quality Work &amp; Careful Surface Preparation</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-[#D3DCE5]" />
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#315E8C]" />
            <span>On-Time Delivery &amp; Clean Site Finishing</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-[#D3DCE5]" />
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#082757]" />
            <span>Customer Satisfaction Focus Across Lagos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
