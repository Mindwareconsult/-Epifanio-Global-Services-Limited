import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  MessageSquare,
  FolderOpen,
  Layers,
  CheckCircle2,
  Building2
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface ProjectsPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

export default function ProjectsPage({ onOpenQuoteModal }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const availableCategories = Array.from(new Set(PROJECTS.map((p) => p.category)));
  const categories = availableCategories.length > 0 ? ['All', ...availableCategories] : [];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss a roofing or waterproofing project for my property.'
  )}`;

  const breadcrumbs = [{ name: 'Projects', path: '/projects' }];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Our Projects | Roof Waterproofing Solutions | Epifanio Global Services Limited"
        description="Explore Epifanio Global Services Limited's roofing and waterproofing project focus in Lagos, Nigeria—covering bituminous sheet membranes, flat concrete roofs, terraces, and leak repairs."
        canonicalPath="/projects"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 border-b border-[#315E8C]/40 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">Projects</span>
            </nav>

            <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              Roofing and Waterproofing Solutions in Focus
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              Our Projects
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              Epifanio Global Services Limited delivers specialist roof waterproofing, bituminous sheet membrane installation, and leak remediation for residential and commercial properties in Lagos.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg cursor-pointer"
              >
                DISCUSS YOUR PROJECT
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

      {/* 2. Portfolio Introduction */}
      <section className="py-14 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Workmanship &amp; Documentation Standards
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
                Why System Selection, Preparation &amp; Execution Matter
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                Every roof presents distinct substrate conditions, drainage falls, parapet transitions, and exposure demands. Protecting a building reliably depends on selecting an appropriate waterproofing system, preparing the roof surface carefully, and executing perimeter detailing cleanly.
              </p>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-2.5 text-xs sm:text-sm text-[#4F575B]">
                <div className="flex items-center gap-2 text-[#082757] font-tech font-bold uppercase text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#315E8C]" />
                  <span>Authentic Project Policy</span>
                </div>
                <p className="leading-relaxed">
                  We showcase only verified Epifanio Global Services Limited project records approved for publication—never fictional case studies or third-party work.
                </p>
              </div>
              <div className="p-5 bg-[#082757] text-white rounded-sm space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-tech font-bold uppercase text-[#F9DA14]">
                    <Building2 className="w-4 h-4" />
                    Corporate Client Portfolio
                  </span>
                  <Link
                    to="/about#clients"
                    className="font-tech font-bold uppercase text-white hover:text-[#F9DA14] underline"
                  >
                    View Clients
                  </Link>
                </div>
                <p className="text-slate-200 leading-relaxed">
                  Across Nigeria, Epifanio serves corporate organisations including Nestlé Nigeria Plc, Dangote Group, Eimar Real Estate, Honeywell Flour Mills Plc (Apapa), LoveWorld Medical Centre (Ikeja), Julius Berger Nigeria Plc, Eko Hotel &amp; Suites (Lagos), and Unilever Nigeria Plc (Ogun State). Client relationships are presented separately from the individual documented project records below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dynamic Category Filter Bar (Only rendered when verified projects exist) */}
      {categories.length > 0 && (
        <section className="bg-white border-b border-[#D3DCE5] sticky top-[65px] sm:top-[69px] md:top-[102px] lg:top-[106px] z-20 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto gap-4">
            <div className="flex items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-tech uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#082757] text-[#F9DA14] font-bold'
                      : 'bg-[#F8FAFC] text-[#4F575B] border border-[#D3DCE5] hover:text-[#082757]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-tech text-[#315E8C] font-semibold hidden sm:block whitespace-nowrap">
              {filteredProjects.length} Verified {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>
        </section>
      )}

      {/* 4. Project Portfolio Area */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#D3DCE5] hover:border-[#315E8C] rounded-sm overflow-hidden flex flex-col justify-between group transition-all duration-200 shadow-sm"
                >
                  <div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="block relative aspect-4/3 overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5]"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech text-[#F9DA14] uppercase font-bold rounded-sm">
                        {project.category}
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 bg-[#0E1724]/85 text-[10px] font-tech text-white uppercase font-semibold rounded-sm">
                          {project.workStatus}
                        </span>
                        {project.stages.length > 1 && (
                          <span className="px-2.5 py-1 bg-[#F9DA14] text-[10px] font-tech text-[#082757] uppercase font-bold rounded-sm">
                            {project.stages.length} Photos
                          </span>
                        )}
                      </div>
                      {project.location && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#0E1724]/85 text-[10px] font-tech text-white flex items-center gap-1 rounded-sm">
                          <MapPin className="w-3 h-3 text-[#F9DA14]" /> {project.location}
                        </div>
                      )}
                    </Link>

                    <div className="p-6">
                      <span className="text-[11px] font-tech text-[#315E8C] uppercase tracking-wider font-bold block">
                        {project.propertyType}
                      </span>
                      <h3 className="font-heading text-2xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors mt-1 leading-snug">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      {project.locations && project.locations.length > 0 && (
                        <ul className="mt-2 space-y-1 text-[11px] font-tech text-[#082757] font-semibold">
                          {project.locations.map((loc) => (
                            <li key={loc} className="flex items-start gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#315E8C] flex-shrink-0 mt-0.5" />
                              <span>{loc}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="text-sm text-[#4F575B] mt-2.5 line-clamp-3 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#D3DCE5] space-y-1.5 text-xs text-[#4F575B]">
                        {project.scope.slice(0, 2).map((s, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#082757] flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#D3DCE5] bg-[#F8FAFC]/60 flex items-center justify-between">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="text-xs font-tech text-[#082757] hover:text-[#315E8C] font-bold uppercase flex items-center gap-1"
                    >
                      View Project Photos <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal()}
                      className="text-xs font-tech font-bold text-[#315E8C] hover:text-[#082757] uppercase cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Polished Empty Portfolio State */
            <div className="bg-white border border-[#D3DCE5] rounded-sm p-8 sm:p-12 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <div className="w-12 h-12 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                    <FolderOpen className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                    Portfolio Updates Pending Documentation
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757] leading-tight">
                    Verified Waterproofing Project Showcases Will Be Published Here
                  </h2>
                  <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                    Project documentation and case studies will be added to this portfolio as verified Epifanio Global Services Limited installations are prepared and cleared for public showcase. Rather than displaying unrelated imagery or placeholder examples, we keep this section dedicated strictly to authentic company work.
                  </p>
                  <p className="text-sm text-[#4F575B] leading-relaxed">
                    If you are planning a roof waterproofing project or dealing with an active roof leak in Lagos, we welcome you to share your property details directly for a consultation.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal()}
                      className="px-6 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-colors cursor-pointer shadow-sm"
                    >
                      DISCUSS YOUR PROJECT
                    </button>
                    <Link
                      to="/our-process"
                      className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-colors inline-flex items-center gap-1.5"
                    >
                      See Our Waterproofing Process <ArrowRight className="w-4 h-4 text-[#F9DA14]" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm p-6 space-y-4">
                  <div className="flex items-center gap-2 text-[#082757]">
                    <Layers className="w-4 h-4 text-[#315E8C]" />
                    <h3 className="font-heading text-xl uppercase font-bold">
                      Specialist Services Available For Enquiry
                    </h3>
                  </div>
                  <p className="text-xs text-[#4F575B]">
                    Explore our six core waterproofing service areas while project showcases are compiled:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        className="p-3 bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm flex items-center justify-between gap-2 text-xs font-semibold text-[#082757] hover:text-[#315E8C] transition-colors group"
                      >
                        <span className="leading-snug">{service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#315E8C] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Conversion Section */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited • Lagos, Nigeria
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white">
            Planning a Roofing or Waterproofing Project?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Share your roof type, property location, and waterproofing requirements to discuss a suitable approach and quotation for your building.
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
