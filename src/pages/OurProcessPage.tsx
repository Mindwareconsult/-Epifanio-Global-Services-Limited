import { Link } from 'react-router-dom';
import {
  Search,
  Wrench,
  Droplets,
  Layers,
  ShieldCheck,
  ClipboardCheck,
  ArrowRight,
  MessageSquare,
  Info,
  CheckCircle2
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface OurProcessPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Roof Inspection and Assessment',
    icon: Search,
    summary:
      'Understanding roof surface condition, drainage layout, and the nature of any reported water ingress.',
    description:
      'Before waterproofing work begins, the roof and any reported water-ingress concerns should be assessed to understand the condition of the substrate, slope, rainwater outlets, parapet junctions, and any existing waterproofing layers. This helps confirm what preparation is needed and which waterproofing approach is appropriate.',
    highlights: [
      'Review of visible cracks, ponding areas, and damp pathways',
      'Evaluation of roof geometry, parapet junctions, and outlets',
      'Confirmation of suitable scope based on roof condition'
    ]
  },
  {
    number: '02',
    title: 'Surface Preparation',
    icon: Wrench,
    summary:
      'Preparing the roof surface cleanly and addressing relevant defects before waterproofing installation.',
    description:
      'Loose dust, surface debris, flaking residues, or local substrate defects can undermine membrane bonding and finish quality. Surface preparation brings the deck into a cleaner, sounder condition—addressing relevant cracks, spalled sections, or uneven edges as appropriate before waterproofing layers are installed.',
    highlights: [
      'Clearing dust, debris, and loose material from the roof deck',
      'Addressing relevant substrate defects or surface irregularities',
      'Preparing parapet bases, corners, and outlet zones'
    ]
  },
  {
    number: '03',
    title: 'Appropriate Priming, Where Required',
    icon: Droplets,
    summary:
      'Applying compatible primer only where required by the selected waterproofing system and instructions.',
    description:
      'Depending on the selected waterproofing system, substrate porosity, and manufacturer product guidance, an appropriate primer coat may be applied to help prepare the roof surface for bonding. Priming is not mandatory for every waterproofing system or surface condition; its necessity is determined by the selected specification.',
    highlights: [
      'Determined by the selected waterproofing system and substrate',
      'Helps bind residual surface dust where bituminous priming is specified',
      'Skipped or adjusted where product guidance or systems do not require it'
    ]
  },
  {
    number: '04',
    title: 'Membrane Installation',
    icon: Layers,
    summary:
      'Installing the selected waterproofing system with attention to alignment, bonding, and seam overlaps.',
    description:
      'Once the roof surface is suitably prepared, the selected waterproofing membrane or protective system is installed using appropriate application methods—such as controlled torch-applied bonding for compatible bituminous sheet systems—with careful attention to sheet alignment, lap overlaps, joints, and edges.',
    highlights: [
      'Application method matched to the chosen system and roof deck',
      'Careful alignment across the main roof field',
      'Consistent attention to lap overlaps and joint sealing'
    ]
  },
  {
    number: '05',
    title: 'Detailing and Finishing',
    icon: ShieldCheck,
    summary:
      'Treating vulnerable junctions, outlets, upstands, edges, and parapets where water concentrates.',
    description:
      'Most roof leaks begin at transitions rather than across flat open spans. Dedicated detailing around parapet upstands, internal and external corners, roof drains, pipe penetrations, and termination edges helps maintain continuity across the full waterproofing envelope.',
    highlights: [
      'Upstand and wall-to-slab perimeter finishing',
      'Careful treatment around rainwater outlets and pipe collars',
      'Neat corner folds and edge terminations'
    ]
  },
  {
    number: '06',
    title: 'Final Inspection and Quality Checks',
    icon: ClipboardCheck,
    summary:
      'Inspecting completed workmanship, detailing, and visible seams before project handover.',
    description:
      'Upon completion, the installed waterproofing layer and critical perimeter details should be inspected carefully to check overlap continuity, upstand terminations, outlet clearances, and any visible workmanship issues prior to handover.',
    highlights: [
      'Visual review of membrane seams and edge terminations',
      'Check of outlet openings, parapet junctions, and exposed corners',
      'Clean site clearing and final project walkthrough'
    ]
  }
];

export default function OurProcessPage({ onOpenQuoteModal }: OurProcessPageProps) {
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss my roofing project and arrange an inspection.'
  )}`;

  const breadcrumbs = [{ name: 'Our Process', path: '/our-process' }];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Our Waterproofing Process | Epifanio Global Services Limited"
        description="Learn how Epifanio Global Services Limited approaches roof waterproofing in Lagos—from roof inspection and surface preparation through membrane installation, detailing, and final inspection."
        canonicalPath="/our-process"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 border-b border-[#315E8C]/40 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
              >
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-slate-400">/</span>
                <span className="text-white">Our Process</span>
              </nav>

              <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
                Epifanio Waterproofing Approach
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
                Our Waterproofing Process
              </h1>

              <p className="text-base sm:text-xl text-slate-200 font-sans leading-relaxed max-w-2xl">
                A structured approach to protecting your roof against water penetration.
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
                  Discuss Your Roofing Project
                </a>
              </div>
            </div>

            {/* Clean Architectural Layer Visual */}
            <div className="lg:col-span-5">
              <div className="bg-[#0E1724] border border-[#315E8C]/60 rounded-sm p-6 space-y-4 shadow-2xl">
                <span className="text-[11px] font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
                  General Service Framework
                </span>
                <div className="rounded-sm overflow-hidden border border-white/10">
                  <img
                    src="/assets/epifanio/illustrative-torch-application.webp"
                    alt="Illustrative controlled torch-applied bituminous waterproofing membrane installation on concrete roof deck"
                    width={1200}
                    height={896}
                    className="w-full h-48 object-cover"
                    loading="eager"
                  />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Exact preparation, priming, and installation steps depend on roof substrate conditions and the selected waterproofing system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framework Transparency Notice */}
      <section className="py-6 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-3 text-xs sm:text-sm text-[#4F575B]">
            <Info className="w-5 h-5 text-[#315E8C] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#082757]">Service Framework Note:</strong> The stages outlined below represent a general waterproofing workflow. Not every roof follows an identical sequence—specific materials, priming needs, and application techniques are confirmed according to your roof condition and the selected system.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Six-Stage Process Breakdown */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
              Six Structured Stages
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] mt-1">
              From Assessment to Final Handover Checks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROCESS_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <article
                  key={stage.number}
                  className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-[#082757]" />
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-tech font-bold uppercase tracking-wider text-[#315E8C]">
                          Stage {stage.number}
                        </span>
                      </div>
                      <span aria-hidden="true" className="font-heading text-3xl font-bold text-[#D3DCE5]">
                        {stage.number}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl uppercase font-bold text-[#082757] leading-tight">
                      {stage.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-semibold text-[#315E8C] mt-1.5">
                      {stage.summary}
                    </p>

                    <p className="text-sm text-[#4F575B] mt-3 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#D3DCE5] space-y-2 text-xs sm:text-sm text-[#4F575B]">
                    {stage.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Preparation & Detailing Matter + System Selection */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-4">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Critical Workmanship Principles
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                Why Preparation and Detailing Matter
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Waterproofing rarely fails in the middle of a clean concrete slab without an underlying cause. Most recurring leaks begin where dust prevented clean adhesion, where cracks were covered over without attention, or where parapet upstands, drainage outlets, and wall joints were left poorly finished.
              </p>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Taking time to prepare the roof deck and detail joints, edges, corners, and penetrations properly helps the finished waterproofing system perform reliably when heavy rainfall arrives.
              </p>
              <div className="pt-2">
                <Link
                  to="/services/surface-preparation-membrane-detailing"
                  className="inline-flex items-center gap-1.5 text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] hover:underline"
                >
                  Learn About Surface Preparation &amp; Detailing <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-4">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Matching System to Roof
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                The Importance of Choosing an Appropriate Waterproofing System
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Not every building or roof condition calls for the same material or installation technique. A bare concrete slab, a previously coated flat roof, an exposed residential terrace, and a roof with heat-sensitive details each present different practical requirements.
              </p>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Matching the waterproofing method to the substrate, drainage pattern, and intended roof usage—rather than forcing a one-size-fits-all approach—supports cleaner installation and more dependable long-term results.
              </p>
              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] hover:underline"
                >
                  Explore All Waterproofing Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Offered Links */}
      <section className="py-16 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
              Specialist Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] mt-1">
              Types of Roofing &amp; Waterproofing Services Offered
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="p-5 bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm flex items-center justify-between gap-3 group transition-colors shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-tech uppercase text-[#315E8C] font-bold block">
                    {service.category}
                  </span>
                  <h3 className="font-heading text-xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors leading-snug mt-0.5">
                    {service.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-[#082757] group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Conversion Section */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited • {primaryPhone.number}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white">
            Discuss Your Roofing Project
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us about your flat roof, terrace, balcony, or active roof leak. Our team will walk through the assessment steps and prepare a clear quotation discussion for your property.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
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
