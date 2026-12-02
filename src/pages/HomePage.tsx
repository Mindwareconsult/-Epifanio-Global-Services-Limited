import { Link } from 'react-router-dom';
import {
  Layers,
  Building2,
  Flame,
  Search,
  Umbrella,
  Wrench,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Sparkles,
  MessageSquare,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import SEO from '../components/common/SEO';

interface HomePageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  'bituminous-sheet-membrane-installation': <Layers className="w-5 h-5 text-[#082757]" />,
  'flat-roof-waterproofing': <Building2 className="w-5 h-5 text-[#082757]" />,
  'torch-applied-membrane-systems': <Flame className="w-5 h-5 text-[#082757]" />,
  'roof-leak-detection-repairs': <Search className="w-5 h-5 text-[#082757]" />,
  'terrace-parapet-balcony-waterproofing': <Umbrella className="w-5 h-5 text-[#082757]" />,
  'surface-preparation-membrane-detailing': <Wrench className="w-5 h-5 text-[#082757]" />
};

export default function HomePage({ onOpenQuoteModal }: HomePageProps) {
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to enquire about your roof waterproofing services.'
  )}`;

  const trustPillars = [
    {
      title: 'Quality Materials',
      desc: 'Suitable bituminous sheet membranes, primers where required, and compatible detailing materials selected for roof durability.',
      icon: ShieldCheck,
      tag: 'Material Focus'
    },
    {
      title: 'Expert Installation',
      desc: 'Controlled application of bituminous and torch-applied membrane systems matched to the roof substrate and project scope.',
      icon: Flame,
      tag: 'System Execution'
    },
    {
      title: 'Professional Workmanship',
      desc: 'Methodical surface preparation, clean site standards, and final quality checks before handover.',
      icon: Award,
      tag: 'Workmanship'
    },
    {
      title: 'Attention to Critical Details',
      desc: 'Focused finishing around parapet upstands, rainwater outlets, joints, edges, and exposed roof transitions.',
      icon: Sparkles,
      tag: 'Detailing Care'
    }
  ];

  const processPreview = [
    { step: '01', title: 'Roof Inspection & Assessment' },
    { step: '02', title: 'Surface Preparation' },
    { step: '03', title: 'Appropriate Priming (Where Required)' },
    { step: '04', title: 'Membrane Installation' },
    { step: '05', title: 'Detailing & Finishing' },
    { step: '06', title: 'Final Inspection & Quality Checks' }
  ];

  const applications = [
    {
      title: 'Flat and Concrete Roofs',
      desc: 'Residential concrete decks and commercial flat roof slabs exposed to direct rainfall and standing surface moisture.',
      link: '/services/flat-roof-waterproofing'
    },
    {
      title: 'Terraces',
      desc: 'Open rooftop terraces and entertainment decks requiring watertight protection across wide slabs and perimeter walls.',
      link: '/services/terrace-parapet-balcony-waterproofing'
    },
    {
      title: 'Parapets',
      desc: 'Perimeter roof walls and upstand junctions where driven rain can penetrate behind exposed wall finishes.',
      link: '/services/terrace-parapet-balcony-waterproofing'
    },
    {
      title: 'Balconies',
      desc: 'Exposed cantilevered and recessed balcony slabs requiring clean drainage slope transitions and threshold detailing.',
      link: '/services/terrace-parapet-balcony-waterproofing'
    },
    {
      title: 'Other Suitable Exposed Roof Surfaces',
      desc: 'Utility decks, concrete roof extensions, and weathered roofs needing targeted leak detection or membrane renewal.',
      link: '/services/roof-leak-detection-repairs'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Epifanio Global Services Limited | Roof Waterproofing Specialists in Lagos"
        description="Your Trusted Partner in Roof Waterproofing. Epifanio Global Services Limited provides bituminous sheet membrane installation, flat roof waterproofing, torch-applied systems, and leak repairs in Lagos, Nigeria."
        canonicalPath="/"
        ogImage="/assets/epifanio/illustrative-flat-roof-waterproofing.webp"
      />

      {/* =====================================================================
          SECTION 1: HERO
          ===================================================================== */}
      <section className="relative bg-[#082757] text-white overflow-hidden border-b border-[#315E8C]/40">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/epifanio/illustrative-flat-roof-waterproofing.webp"
            alt="Illustrative flat concrete roof protected with continuous bituminous sheet membrane waterproofing"
            width={1376}
            height={768}
            className="w-full h-full object-cover object-center opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#082757] via-[#082757]/92 to-[#0E1724]/88" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#0E1724]/80 border border-[#315E8C]/60 text-xs font-tech uppercase tracking-wider text-[#F9DA14] font-semibold">
                <span>{COMPANY_INFO.brandPromise} • Lagos, Nigeria</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-heading font-bold uppercase tracking-tight text-white leading-[0.98]">
                  Your Trusted Partner in{' '}
                  <span className="text-[#F9DA14]">Roof Waterproofing.</span>
                </h1>
                <p className="text-xl sm:text-2xl font-heading uppercase font-semibold tracking-wide text-slate-200">
                  Building a Dry and Durable Future.
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
                Professional roofing and waterproofing solutions designed to help protect residential and commercial properties against water penetration, roof leakage, and moisture-related damage.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="px-7 py-4 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  REQUEST A FREE QUOTE
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/services"
                  className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-tech font-semibold uppercase tracking-wider text-sm transition-colors border border-white/25 rounded-sm flex items-center justify-center gap-2"
                >
                  EXPLORE OUR SERVICES
                  <ArrowUpRight className="w-4 h-4 text-[#F9DA14]" />
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs sm:text-sm">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#25D366] hover:text-white font-tech font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp ({primaryPhone.displayShort})
                </a>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-slate-300 font-tech uppercase tracking-wider text-xs">
                  {COMPANY_INFO.address.street}, {COMPANY_INFO.address.state}
                </span>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0E1724] border border-[#315E8C]/60 rounded-sm overflow-hidden shadow-2xl">
                <div className="relative h-56 overflow-hidden border-b border-white/10">
                  <img
                    src="/assets/epifanio/illustrative-torch-application.webp"
                    alt="Illustrative torch-applied bituminous waterproofing sheet membrane installation"
                    width={1200}
                    height={896}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech uppercase tracking-wider text-[#F9DA14] font-bold rounded-sm">
                    Illustrative Waterproofing Application
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
                      Core Specialist Focus
                    </span>
                    <h2 className="font-heading text-2xl uppercase font-bold text-white mt-0.5">
                      Bituminous Membranes &amp; Flat Roof Protection
                    </h2>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-300">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#082757]/50 border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                      <span>Bituminous sheet membrane &amp; torch-applied membrane installation</span>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#082757]/50 border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                      <span>Flat roof, concrete slab, terrace, parapet &amp; balcony waterproofing</span>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#082757]/50 border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                      <span>Roof leak detection, surface preparation &amp; junction detailing</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-tech">Hours: {COMPANY_INFO.operatingHours}</span>
                    <a
                      href={`tel:${primaryPhone.raw}`}
                      className="font-tech font-bold text-[#F9DA14] hover:underline flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" /> {primaryPhone.displayShort}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: COMPANY INTRODUCTION
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Epifanio Global Services Limited
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-[#082757] leading-tight">
                Specialist Roofing &amp; Waterproofing Solutions
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                {COMPANY_INFO.description}
              </p>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Based in Ojota, Lagos State, our work centres on protecting buildings from roof leakage and moisture penetration through suitable waterproofing materials, careful surface preparation, and attentive finishing around vulnerable roof transitions.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors rounded-sm inline-flex items-center gap-2"
                >
                  About Epifanio Global Services
                  <ArrowRight className="w-4 h-4 text-[#F9DA14]" />
                </Link>
                <Link
                  to="/our-process"
                  className="text-xs sm:text-sm font-tech font-bold uppercase text-[#315E8C] hover:text-[#082757] hover:underline"
                >
                  View Our Waterproofing Process &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm overflow-hidden border border-[#D3DCE5] shadow-sm bg-[#F8FAFC]">
                <img
                  src="/assets/epifanio/illustrative-bituminous-membrane.webp"
                  alt="Illustrative bituminous waterproofing membrane seam overlaps and parapet upstand detailing"
                  width={1200}
                  height={896}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
                <div className="p-4 bg-white border-t border-[#D3DCE5] flex items-center justify-between text-xs text-[#4F575B]">
                  <span className="font-tech font-semibold text-[#082757] uppercase">
                    Membrane &amp; Junction Detailing
                  </span>
                  <span>Illustrative visual</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: SERVICES OVERVIEW (ALL 6 SERVICES)
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                Six Specialist Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-[#082757] mt-1">
                Our Roofing &amp; Waterproofing Services
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] mt-2">
                Comprehensive roof waterproofing, membrane installation, leak tracing, and detailing services tailored to each roof's condition.
              </p>
            </div>
            <Link
              to="/services"
              className="text-xs sm:text-sm font-tech text-[#082757] hover:text-[#315E8C] font-bold uppercase flex items-center gap-1.5 whitespace-nowrap"
            >
              View All Services Overview <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#D3DCE5] hover:border-[#315E8C] transition-all duration-200 rounded-sm p-6 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center group-hover:border-[#315E8C] transition-colors">
                      {serviceIcons[service.id]}
                    </div>
                    <span className="text-[10px] font-tech uppercase tracking-wider px-2.5 py-1 bg-[#F8FAFC] border border-[#D3DCE5] text-[#315E8C] rounded-sm font-bold">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold uppercase text-[#082757] group-hover:text-[#315E8C] transition-colors leading-tight">
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>

                  <p className="text-sm text-[#4F575B] mt-2.5 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#4F575B] border-t border-[#D3DCE5] pt-3">
                    {service.benefits.slice(0, 2).map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#082757] flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-[#D3DCE5] flex items-center justify-between gap-2">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs font-tech text-[#082757] group-hover:text-[#315E8C] font-bold uppercase flex items-center gap-1"
                  >
                    View Service Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(service.id)}
                    className="text-xs font-tech font-bold text-[#315E8C] hover:text-[#082757] underline cursor-pointer uppercase"
                  >
                    Get Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: REAL PROJECTS PORTFOLIO PREVIEW
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                Authentic Field Work
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-[#082757] mt-1">
                Real Projects. Practical Waterproofing Solutions.
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] mt-2">
                Selected field photographs documenting bituminous membrane installation, parapet detailing, and completed waterproofing works across concrete and metal roofs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="text-xs sm:text-sm font-tech text-[#082757] hover:text-[#315E8C] font-bold uppercase flex items-center gap-1.5 whitespace-nowrap"
              >
                View All Projects <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="px-4 py-2 bg-[#F8FAFC] hover:bg-[#082757] text-[#082757] hover:text-[#F9DA14] border border-[#D3DCE5] font-tech font-bold uppercase text-xs rounded-sm transition-colors whitespace-nowrap"
              >
                Explore Project Gallery
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              ...PROJECTS.filter((project) => project.id === 'project-16'),
              ...PROJECTS.filter((project) => project.featured && project.id !== 'project-16')
            ]
              .slice(0, 6)
              .map((project) => (
                <article
                  key={project.id}
                  className="bg-[#F8FAFC] border border-[#D3DCE5] hover:border-[#315E8C] transition-all duration-200 rounded-sm overflow-hidden flex flex-col justify-between group shadow-sm"
                >
                  <div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="block relative aspect-4/3 overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5]"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        className="w-full h-full object-cover object-[center_35%] group-hover:scale-103 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech uppercase tracking-wider text-[#F9DA14] font-bold rounded-sm">
                        {project.workStatus}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#0E1724]/85 text-[10px] font-tech uppercase tracking-wider text-white font-semibold rounded-sm">
                        {project.stages.length} {project.stages.length === 1 ? 'Photo' : 'Photos'}
                      </span>
                    </Link>

                    <div className="p-5 space-y-2.5">
                      <span className="text-[10px] font-tech uppercase tracking-wider text-[#315E8C] font-bold block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-heading font-bold uppercase text-[#082757] group-hover:text-[#315E8C] transition-colors leading-tight">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      {project.locations && project.locations.length > 0 && (
                        <p className="text-[11px] font-tech font-semibold text-[#082757] leading-snug flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#315E8C] flex-shrink-0 mt-0.5" />
                          <span>
                            {project.locations.map((loc) => loc.replace(/\.$/, '')).join(' • ')}
                          </span>
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[#4F575B] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-white border-t border-[#D3DCE5] flex items-center justify-between text-xs">
                    <span className="font-tech uppercase text-[#4F575B] font-semibold truncate pr-2">
                      {project.propertyType}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="font-tech font-bold uppercase text-[#082757] group-hover:text-[#315E8C] inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      View Project Photos <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: WHY CHOOSE EPIFANIO
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
              Why Choose Epifanio Global Services Limited?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-[#082757] leading-tight">
              Protecting Your Property Starts with the Right Waterproofing Approach
            </h2>
            <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
              {COMPANY_INFO.whyChooseSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#D3DCE5] rounded-sm p-6 flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-[#082757]" />
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-tech uppercase tracking-wider px-2 py-0.5 bg-[#F8FAFC] border border-[#D3DCE5] text-[#315E8C] rounded-sm font-bold">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl uppercase font-bold text-[#082757] leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F575B] mt-2.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: OUR ESTEEMED CLIENTS (COMPACT CORPORATE PORTFOLIO STRIP)
          ===================================================================== */}
      <section className="py-14 md:py-16 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                {COMPANY_INFO.clientsSection.title}
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                {COMPANY_INFO.clientsSection.headline}
              </h2>
              <p className="text-xs sm:text-sm text-[#4F575B] leading-relaxed">
                {COMPANY_INFO.clientsSection.introParagraphs[0]}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="px-4 py-2 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase text-xs rounded-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                Explore Projects <ArrowRight className="w-3.5 h-3.5 text-[#F9DA14]" />
              </Link>
              <Link
                to="/about#clients"
                className="text-xs font-tech font-bold uppercase text-[#315E8C] hover:text-[#082757] hover:underline whitespace-nowrap"
              >
                About Our Clients &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {COMPANY_INFO.esteemedClients.map((client) => (
              <div
                key={client.name}
                className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-3"
              >
                <Building2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                <div>
                  <span className="font-heading text-lg uppercase font-bold text-[#082757] block leading-snug">
                    {client.name}
                  </span>
                  <span className="text-[11px] font-tech uppercase tracking-wider text-[#315E8C] font-semibold">
                    {client.context}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs font-tech uppercase tracking-wider text-[#4F575B] font-semibold">
            {COMPANY_INFO.clientsSection.footerNote}
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: OUR PROCESS (6-STAGE VISUAL PREVIEW)
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-[#082757] text-white border-b border-[#315E8C]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-tech text-[#F9DA14] font-bold tracking-widest block">
                Structured Waterproofing Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white mt-1">
                A Careful Approach to Roof Waterproofing
              </h2>
              <p className="text-sm sm:text-base text-slate-200 mt-2">
                Depending on roof conditions and the selected waterproofing system, projects generally progress through six focused stages from inspection through final checks.
              </p>
            </div>
            <Link
              to="/our-process"
              className="px-5 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs rounded-sm inline-flex items-center gap-2 whitespace-nowrap self-start md:self-auto"
            >
              Explore Full Process <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {processPreview.map((item) => (
              <Link
                key={item.step}
                to="/our-process"
                className="p-5 bg-[#0E1724] border border-[#315E8C]/40 hover:border-[#F9DA14] rounded-sm flex items-center gap-4 group transition-colors"
              >
                <span className="w-11 h-11 rounded-sm bg-[#082757] border border-[#315E8C]/60 flex items-center justify-center font-heading text-2xl font-bold text-[#F9DA14] flex-shrink-0">
                  {item.step}
                </span>
                <div>
                  <span className="text-[10px] font-tech uppercase tracking-wider text-slate-400 block">
                    Stage {item.step}
                  </span>
                  <h3 className="font-heading text-xl uppercase font-bold text-white group-hover:text-[#F9DA14] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: APPLICATIONS
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                Where Waterproofing Is Required
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                Waterproofing Applications Matched to Roof Condition
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Different roof surfaces and architectural transitions require tailored care. The appropriate waterproofing solution depends on the condition of the roof deck, drainage layout, exposure, and project requirements.
              </p>

              <div className="rounded-sm overflow-hidden border border-[#D3DCE5] shadow-sm bg-white">
                <img
                  src="/assets/epifanio/illustrative-terrace-parapet.webp"
                  alt="Illustrative waterproofed terrace, parapet wall upstand flashing, and rainwater outlet"
                  width={1200}
                  height={896}
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
                <div className="px-4 py-2.5 bg-white border-t border-[#D3DCE5] flex items-center justify-between text-xs text-[#4F575B]">
                  <span className="font-tech font-semibold text-[#082757] uppercase">
                    Terrace &amp; Parapet Detailing
                  </span>
                  <span>Illustrative visual</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {applications.map((app) => (
                <Link
                  key={app.title}
                  to={app.link}
                  className="p-5 bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm flex flex-col justify-between group transition-colors shadow-xs"
                >
                  <div>
                    <h3 className="font-heading text-xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors">
                      {app.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F575B] mt-2 leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-tech font-bold uppercase text-[#082757] inline-flex items-center gap-1">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: ABOUT EPIFANIO
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                About Epifanio
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
                Focused on Protecting Lives, Properties &amp; Investments
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                {COMPANY_INFO.aboutSummary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm">
                  <span className="text-[11px] font-tech uppercase font-bold text-[#315E8C] block">
                    Our Mission
                  </span>
                  <p className="text-xs sm:text-sm text-[#0E1724] mt-1 leading-relaxed">
                    {COMPANY_INFO.mission}
                  </p>
                </div>
                <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm">
                  <span className="text-[11px] font-tech uppercase font-bold text-[#315E8C] block">
                    Our Vision
                  </span>
                  <p className="text-xs sm:text-sm text-[#0E1724] mt-1 leading-relaxed">
                    {COMPANY_INFO.vision}
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] hover:underline"
                >
                  Read More About Epifanio Global Services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-5">
                <img
                  src="/assets/epifanio/epifanio-logo-clean.png"
                  alt="Epifanio Global Services Limited Logo"
                  width={326}
                  height={105}
                  className="h-14 w-auto object-contain"
                  loading="lazy"
                />
                <div className="space-y-3 text-xs sm:text-sm text-[#4F575B] border-t border-[#D3DCE5] pt-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.address.fullFormatted}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <a href={`tel:${primaryPhone.raw}`} className="font-semibold text-[#082757] hover:underline">
                      {primaryPhone.number}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <span>Operating Hours: {COMPANY_INFO.operatingHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: CONVERSION & CLOSING BRAND MESSAGE
          ===================================================================== */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#082757] border border-[#315E8C]/50 p-8 sm:p-12 rounded-sm shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs uppercase font-tech text-[#F9DA14] font-bold tracking-widest block">
                  {COMPANY_INFO.closingBrandMessage.company}
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white leading-tight">
                  {COMPANY_INFO.closingBrandMessage.headline}
                </h2>
                <p className="text-base sm:text-lg font-heading uppercase tracking-wide text-[#F9DA14] font-semibold">
                  {COMPANY_INFO.closingBrandMessage.motto}
                </p>
                <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                  Discuss your roofing, waterproofing, or structural protection requirements with our team and take the next step towards a dependable solution for your property.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="w-full py-4 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors shadow-lg cursor-pointer text-center rounded-sm"
                >
                  REQUEST A FREE QUOTE
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors text-center flex items-center justify-center gap-2 rounded-sm shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  CHAT WITH US ON WHATSAPP
                </a>
                <Link
                  to="/contact"
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-tech font-semibold uppercase tracking-wider text-xs transition-colors text-center rounded-sm"
                >
                  CONTACT OUR TEAM
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
