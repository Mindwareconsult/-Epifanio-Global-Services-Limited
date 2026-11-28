import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Building2,
  Flame,
  Search,
  Umbrella,
  Wrench,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  ClipboardCheck,
  Sparkles
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface ServicesPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  'bituminous-sheet-membrane-installation': <Layers className="w-6 h-6 text-[#082757]" />,
  'flat-roof-waterproofing': <Building2 className="w-6 h-6 text-[#082757]" />,
  'torch-applied-membrane-systems': <Flame className="w-6 h-6 text-[#082757]" />,
  'roof-leak-detection-repairs': <Search className="w-6 h-6 text-[#082757]" />,
  'terrace-parapet-balcony-waterproofing': <Umbrella className="w-6 h-6 text-[#082757]" />,
  'surface-preparation-membrane-detailing': <Wrench className="w-6 h-6 text-[#082757]" />
};

export default function ServicesPage({ onOpenQuoteModal }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Membrane Systems',
    'Roofing & Decks',
    'Diagnostics & Repairs',
    'Preparation & Detailing'
  ];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  const breadcrumbs = [{ name: 'Services', path: '/services' }];
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss roof waterproofing services for my property.'
  )}`;

  const servicesCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Epifanio Global Services Limited — Roof Waterproofing Services',
    itemListElement: SERVICES.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `${COMPANY_INFO.website}/services/${service.slug}`
    }))
  };

  const whyWaterproofingMatters = [
    {
      title: 'Appropriate System Selection',
      desc: 'Every roof differs in slope, concrete finish, drainage layout, and exposure. Choosing a compatible waterproofing approach begins with understanding the roof itself.',
      icon: Layers
    },
    {
      title: 'Thorough Surface Preparation',
      desc: 'Removing loose debris, addressing surface defects, and ensuring substrate readiness—including priming where required—supports reliable adhesion.',
      icon: Wrench
    },
    {
      title: 'Installation Quality',
      desc: 'Consistent alignment, controlled bonding, and careful workmanship across the main roof field reduce weak points exposed to tropical rain.',
      icon: ShieldCheck
    },
    {
      title: 'Critical Detailing',
      desc: 'Corners, parapet upstands, rainwater outlets, joints, and service penetrations are frequent entry points for leaks and require focused finishing.',
      icon: Sparkles
    },
    {
      title: 'Final Inspection',
      desc: 'Reviewing overlaps, perimeter terminations, and visible installation details prior to handover helps verify clean, dependable completion.',
      icon: ClipboardCheck
    }
  ];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Roofing & Waterproofing Services in Lagos"
        description="Explore Epifanio Global Services Limited's six specialist services: bituminous sheet membrane installation, flat roof waterproofing, torch-applied membranes, leak repairs, terrace waterproofing, and detailing in Lagos."
        canonicalPath="/services"
        breadcrumbs={breadcrumbs}
        schema={servicesCatalogSchema}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 overflow-hidden border-b border-[#315E8C]/40">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/epifanio/illustrative-flat-roof-waterproofing.webp"
            alt="Illustrative waterproofed commercial flat concrete roof surface"
            width={1376}
            height={768}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#082757] via-[#082757]/90 to-[#0E1724]/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold">
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">Services</span>
            </nav>

            <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              Quality Roofing &amp; Waterproofing Solutions
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              Roofing &amp; Waterproofing Services
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              Epifanio Global Services Limited is a specialist roofing waterproofing contractor in Lagos, focused on bituminous sheet membrane installation, flat and concrete roof waterproofing, leak diagnostics, and careful perimeter detailing for residential and commercial properties.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg cursor-pointer"
              >
                REQUEST A FREE QUOTE
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm flex items-center gap-2 shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                CHAT WITH US ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction */}
      <section className="py-14 md:py-16 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold">
                Protecting Buildings From Moisture Intrusion
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                Targeted Protection Against Roof Leakage and Water Penetration
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Flat roofs, concrete slabs, terraces, and parapet junctions carry steady exposure to rainfall and standing surface moisture. When waterproofing layers are absent, worn, or poorly detailed around edges and outlets, water penetration can gradually lead to interior damp patches, damaged finishes, and recurring maintenance costs.
              </p>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Choosing the right waterproofing approach helps protect both the building envelope and the spaces beneath it. Explore our six specialist services below to see how each addresses specific roof conditions.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm p-6 space-y-4">
                <span className="text-xs font-tech uppercase tracking-wider text-[#082757] font-bold block">
                  Specialist Service Focus
                </span>
                <ul className="space-y-2.5 text-sm text-[#4F575B]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                    <span>Bituminous sheet membrane &amp; torch-applied membrane systems</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                    <span>Flat roof, concrete slab, terrace, parapet &amp; balcony protection</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                    <span>Roof leak tracing, surface preparation &amp; junction detailing</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar — aligned flush below scrolled sticky header */}
      <section className="bg-white border-b border-[#D3DCE5] sticky top-[65px] sm:top-[69px] md:top-[102px] lg:top-[106px] z-20 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-tech uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#082757] text-[#F9DA14] font-bold'
                    : 'bg-[#F8FAFC] text-[#4F575B] border border-[#D3DCE5] hover:text-[#082757] hover:border-[#315E8C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-xs font-tech text-[#315E8C] font-semibold hidden sm:block whitespace-nowrap">
            Showing {filteredServices.length} of {SERVICES.length} Services
          </span>
        </div>
      </section>

      {/* 3. Six Service Cards */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#D3DCE5] hover:border-[#315E8C] rounded-sm overflow-hidden flex flex-col justify-between group transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5]">
                    <img
                      src={service.heroImage}
                      alt={service.heroImageAlt}
                      width={1200}
                      height={896}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech uppercase tracking-wider text-[#F9DA14] font-bold rounded-sm">
                      {service.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] group-hover:border-[#315E8C] transition-colors flex-shrink-0">
                        {serviceIcons[service.id]}
                      </div>
                      <h3 className="font-heading text-2xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors leading-tight">
                        <Link to={`/services/${service.slug}`}>{service.title}</Link>
                      </h3>
                    </div>

                    <p className="text-sm text-[#4F575B] leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#D3DCE5] space-y-2 text-xs text-[#4F575B]">
                      <span className="text-[10px] uppercase font-tech text-[#315E8C] block font-bold tracking-wider">
                        Key Focus Areas
                      </span>
                      {service.benefits.slice(0, 3).map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#082757] flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#D3DCE5] bg-[#F8FAFC]/60 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs font-tech text-[#082757] hover:text-[#315E8C] font-bold uppercase flex items-center gap-1.5"
                  >
                    View Service Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(service.id)}
                    className="px-3 py-1.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] text-[11px] font-tech font-bold uppercase rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Professional Waterproofing Matters */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold">
              What Determines Performance
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] mt-1">
              Why Professional Waterproofing Matters
            </h2>
            <p className="text-sm sm:text-base text-[#4F575B] mt-2 leading-relaxed">
              Dependable roof waterproofing relies on a disciplined combination of system suitability, substrate readiness, careful execution, and finishing checks—not just material alone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {whyWaterproofingMatters.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm p-5 flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-[#082757]" />
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-sm bg-white border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-tech font-bold text-[#315E8C]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl uppercase font-bold text-[#082757] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F575B] mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Approach */}
      <section className="py-16 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D3DCE5] rounded-sm p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-tech text-[#315E8C] uppercase tracking-widest font-bold block">
                Structured Delivery Framework
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                How We Assess Roofing Needs &amp; Deliver Waterproofing Solutions
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Every roof presents its own surface condition, drainage layout, and detailing challenges. From initial roof inspection and surface preparation through membrane application, detailing, and final inspection, our structured workflow helps ensure each stage supports the next.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/our-process"
                className="px-6 py-3.5 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm inline-flex items-center gap-2 shadow-sm"
              >
                Explore Our Process
                <ArrowRight className="w-4 h-4 text-[#F9DA14]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Conversion Section */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited • Lagos, Nigeria
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white">
            Need a Reliable Waterproofing Solution?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Share your roof type, property location, and leakage or waterproofing requirements with our team for a practical quotation discussion.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="px-8 py-4 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg cursor-pointer"
            >
              REQUEST A FREE QUOTE
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              CHAT WITH US ON WHATSAPP
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
