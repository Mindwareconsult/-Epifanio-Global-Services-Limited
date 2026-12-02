import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  Wrench,
  Layers,
  Award,
  Users,
  Building2,
  CheckCircle2,
  HardHat
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { SERVICES } from '../data/services';
import SEO from '../components/common/SEO';

interface AboutPageProps {
  onOpenQuoteModal: () => void;
}

export default function AboutPage({ onOpenQuoteModal }: AboutPageProps) {
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss roofing and waterproofing requirements for my property.'
  )}`;

  const breadcrumbs = [{ name: 'About Us', path: '/about' }];

  const coreValueIcons = [
    Users,
    ShieldCheck,
    Wrench,
    HardHat,
    Clock,
    CheckCircle2
  ];

  const whyChoosePoints = [
    {
      title: 'Practical Project Experience',
      desc: 'Hands-on experience across commercial, industrial, and residential roof waterproofing, leak diagnostics, and structural detailing.',
      icon: Layers
    },
    {
      title: 'Skilled Personnel',
      desc: 'Trained technicians applying disciplined surface preparation, controlled membrane installation, and attentive edge finishing.',
      icon: Users
    },
    {
      title: 'Appropriate Technology & Quality Materials',
      desc: 'Using suitable bituminous sheet membranes, torch-applied systems, and compatible detailing materials matched to roof conditions.',
      icon: ShieldCheck
    },
    {
      title: 'Dependable Solutions Across Sectors',
      desc: 'Delivering durable waterproofing and roofing protection tailored to commercial, industrial, and residential properties.',
      icon: Award
    },
    {
      title: 'Surface Preparation & Detailing Care',
      desc: 'Focused attention on corners, parapet upstands, drainage outlets, ventilation curbs, and critical roof penetrations.',
      icon: Wrench
    }
  ];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="About Epifanio Global Services Limited | Roof Waterproofing Specialists"
        description="Learn about Epifanio Global Services Limited, our mission, vision, core values, and specialist roof waterproofing services in Ojota, Lagos State, Nigeria."
        canonicalPath="/about"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 overflow-hidden border-b border-[#315E8C]/40">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">About Us</span>
            </nav>

            <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              {COMPANY_INFO.secondaryTagline}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              About Epifanio Global Services Limited
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              {COMPANY_INFO.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer rounded-sm shadow-lg"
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

      {/* 2. Company Overview & Verified Details */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-tech text-[#315E8C] uppercase tracking-widest font-bold block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                Specialist Roof Waterproofing for Residential &amp; Commercial Buildings
              </h2>

              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                {COMPANY_INFO.aboutSummary}
              </p>

              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                With specialist emphasis on bituminous sheet membrane installation, torch-applied membrane systems, flat and concrete roof waterproofing, and terrace, parapet, and balcony protection, our work is built around helping property owners prevent roof leakage before moisture spreads to interior finishes and structural elements.
              </p>

              {/* Verified Company Details */}
              <div className="pt-4 border-t border-[#D3DCE5]">
                <h3 className="text-xs uppercase font-tech text-[#082757] font-bold tracking-wider mb-3">
                  Company Contact &amp; Location Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                  <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#315E8C] block font-tech text-[11px] uppercase font-bold">
                        Office Address
                      </span>
                      <span className="text-[#0E1724] font-medium">
                        {COMPANY_INFO.address.fullFormatted}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#315E8C] block font-tech text-[11px] uppercase font-bold">
                        Telephone &amp; WhatsApp
                      </span>
                      <a
                        href={`tel:${primaryPhone.raw}`}
                        className="text-[#0E1724] font-semibold hover:text-[#082757] hover:underline"
                      >
                        {primaryPhone.number}
                      </a>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#315E8C] block font-tech text-[11px] uppercase font-bold">
                        Email
                      </span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-[#0E1724] font-medium hover:text-[#082757] hover:underline break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#315E8C] block font-tech text-[11px] uppercase font-bold">
                        Operating Hours
                      </span>
                      <span className="text-[#0E1724] font-medium">
                        {COMPANY_INFO.operatingHours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Identity Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm overflow-hidden shadow-sm">
                <div className="bg-white p-8 flex items-center justify-center border-b border-[#D3DCE5]">
                  <img
                    src="/assets/epifanio/epifanio-logo-clean.png"
                    alt="Epifanio Global Services Limited Official Logo"
                    width={326}
                    height={105}
                    className="h-24 w-auto object-contain"
                  />
                </div>
                <div className="p-6 bg-[#082757] text-white text-center space-y-1.5">
                  <p className="font-heading text-2xl uppercase font-bold tracking-wide">
                    {COMPANY_INFO.brandTagline}
                  </p>
                  <p className="text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold">
                    {COMPANY_INFO.brandPromise}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Commitment */}
      <section className="py-16 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D3DCE5] rounded-sm p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Our Commitment
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
                Technical Precision, Quality Materials &amp; Health and Safety Discipline
              </h2>
              {COMPANY_INFO.commitmentStatement.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-sm overflow-hidden border border-[#D3DCE5] bg-[#F8FAFC]">
                <img
                  src="/assets/epifanio/illustrative-terrace-parapet.webp"
                  alt="Illustrative waterproofed concrete roof terrace with clean parapet flashing and scupper"
                  width={1200}
                  height={896}
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
                <div className="px-4 py-2.5 bg-white border-t border-[#D3DCE5] flex items-center justify-between text-xs text-[#4F575B]">
                  <span className="font-tech font-semibold text-[#082757] uppercase">
                    Terrace &amp; Parapet Protection
                  </span>
                  <span>Illustrative visual</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mission & Vision */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-4 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-[#082757]" />
              <div className="w-12 h-12 rounded-sm bg-white border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-tech uppercase text-[#315E8C] font-bold tracking-wider block">
                Our Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-[#0E1724] leading-relaxed font-medium">
                {COMPANY_INFO.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-4 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-[#F9DA14]" />
              <div className="w-12 h-12 rounded-sm bg-white border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs font-tech uppercase text-[#315E8C] font-bold tracking-wider block">
                Our Direction
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                Our Vision
              </h2>
              <p className="text-sm sm:text-base text-[#0E1724] leading-relaxed font-medium">
                {COMPANY_INFO.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Core Values */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
              Guiding Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] mt-1">
              Our Core Values
            </h2>
            <p className="text-sm sm:text-base text-[#4F575B] mt-2">
              The principles that guide our inspections, material handling, workmanship, and client relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY_INFO.coreValues.map((val, idx) => {
              const ValueIcon = coreValueIcons[idx] || ShieldCheck;
              return (
                <div
                  key={val.title}
                  className="p-6 bg-white border border-[#D3DCE5] hover:border-[#315E8C] transition-colors rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                        <ValueIcon className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-sm bg-[#082757] text-[#F9DA14] text-xs font-tech font-bold">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl uppercase font-bold text-[#082757] leading-snug">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F575B] mt-2 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Our Esteemed Clients */}
      <section id="clients" className="py-16 md:py-20 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                {COMPANY_INFO.clientsSection.title}
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                {COMPANY_INFO.clientsSection.headline}
              </h2>
              {COMPANY_INFO.clientsSection.introParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <div className="pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs rounded-sm transition-colors"
                >
                  View Documented Projects <ArrowRight className="w-4 h-4 text-[#F9DA14]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPANY_INFO.esteemedClients.map((client, idx) => (
                  <div
                    key={client.name}
                    className="p-5 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-sm bg-white border border-[#D3DCE5] flex items-center justify-center text-[#082757] flex-shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-tech uppercase tracking-wider text-[#315E8C] font-bold block">
                        0{idx + 1} • {client.context}
                      </span>
                      <h3 className="font-heading text-xl uppercase font-bold text-[#082757] leading-snug mt-0.5">
                        {client.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm text-xs font-tech uppercase tracking-wider text-[#082757] font-semibold">
                {COMPANY_INFO.clientsSection.footerNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Specialist Services */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-widest block">
                What We Do
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] mt-1">
                Our Specialist Services
              </h2>
            </div>
            <Link
              to="/services"
              className="text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] flex items-center gap-1.5"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="p-6 bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm flex flex-col justify-between group transition-colors"
              >
                <div>
                  <span className="text-[10px] font-tech uppercase tracking-wider text-[#315E8C] font-bold block mb-2">
                    {service.category}
                  </span>
                  <h3 className="font-heading text-xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4F575B] mt-2 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>
                <span className="mt-4 pt-3 border-t border-[#D3DCE5] text-xs font-tech font-bold uppercase text-[#082757] flex items-center gap-1">
                  Explore Service <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Epifanio */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs uppercase font-tech text-[#F9DA14] font-bold tracking-widest block">
                Why Choose Epifanio Global Services Limited?
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
                Dependable Solutions Across Commercial, Industrial &amp; Residential Projects
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {COMPANY_INFO.whyChooseSummary}
              </p>
            </div>
            <Link
              to="/our-process"
              className="text-xs font-tech font-bold uppercase text-[#F9DA14] hover:underline flex items-center gap-1.5 whitespace-nowrap"
            >
              Read Our Waterproofing Process <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoosePoints.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="p-6 bg-[#082757]/60 border border-[#315E8C]/40 rounded-sm space-y-3"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#0E1724] border border-[#315E8C]/60 flex items-center justify-center text-[#F9DA14]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-xl uppercase font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Closing Brand Message & Conversion Section */}
      <section className="py-16 md:py-20 bg-[#082757] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs uppercase font-tech text-[#F9DA14] font-bold tracking-widest block">
            {COMPANY_INFO.closingBrandMessage.company}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white">
            {COMPANY_INFO.closingBrandMessage.headline}
          </h2>
          <p className="text-lg font-heading uppercase tracking-wide text-[#F9DA14] font-semibold">
            {COMPANY_INFO.closingBrandMessage.motto}
          </p>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Whether you are waterproofing a commercial facility, industrial roof deck, or residential terrace, speak with Epifanio Global Services Limited to discuss a suitable approach.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-8 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer rounded-sm shadow-lg"
            >
              REQUEST A FREE QUOTE
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm flex items-center gap-2 shadow-lg"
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
