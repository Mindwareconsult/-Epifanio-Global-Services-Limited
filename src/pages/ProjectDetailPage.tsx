import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  FolderOpen,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Layers,
  Info
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface ProjectDetailPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

export default function ProjectDetailPage({ onOpenQuoteModal }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [activeStageIndex, setActiveStageIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const project = PROJECTS.find((p) => p.slug === slug || p.id === slug);
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss a roofing or waterproofing project for my property.'
  )}`;

  const stageCount = project?.stages?.length ?? 0;

  const handleNextStage = () => {
    if (activeStageIndex === null || stageCount === 0) return;
    setActiveStageIndex((activeStageIndex + 1) % stageCount);
  };

  const handlePrevStage = () => {
    if (activeStageIndex === null || stageCount === 0) return;
    setActiveStageIndex((activeStageIndex - 1 + stageCount) % stageCount);
  };

  useEffect(() => {
    setActiveStageIndex(null);
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeStageIndex === null) return;
      if (e.key === 'Escape') setActiveStageIndex(null);
      if (e.key === 'ArrowRight') handleNextStage();
      if (e.key === 'ArrowLeft') handlePrevStage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStageIndex, stageCount]);

  useEffect(() => {
    if (activeStageIndex !== null) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
      return () => window.clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [activeStageIndex !== null]);

  if (!project) {
    return (
      <div className="bg-[#F8FAFC] text-[#4F575B]">
        <SEO
          title="Project Not Found | Epifanio Global Services Limited"
          description="The requested project record is unavailable. Explore Epifanio Global Services Limited's waterproofing services or discuss your project requirements."
          canonicalPath={`/projects/${slug || ''}`}
          noIndex={true}
        />

        <section className="py-20 md:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 bg-white border border-[#D3DCE5] rounded-sm p-10 shadow-sm">
            <div className="w-14 h-14 mx-auto rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
              <FolderOpen className="w-7 h-7" />
            </div>
            <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
              Project Record Unavailable
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
              Verified Project Page Not Found
            </h1>
            <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
              There is no verified Epifanio Global Services Limited project case record published at this URL. Browse our current waterproofing services or speak directly with our team about your roof.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/projects"
                className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-sm rounded-sm transition-colors"
              >
                Back to Projects
              </Link>
              <Link
                to="/services"
                className="px-6 py-3 bg-[#F8FAFC] hover:bg-white border border-[#D3DCE5] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm rounded-sm transition-colors"
              >
                Explore Services
              </Link>
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="px-6 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm rounded-sm transition-colors cursor-pointer"
              >
                REQUEST A FREE QUOTE
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const relatedProjects = PROJECTS.filter(
    (p) => p.id !== project.id && (p.category === project.category || p.featured)
  ).slice(0, 3);

  const breadcrumbs = [
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.slug}` }
  ];

  const activeStagePhoto =
    activeStageIndex !== null && project.stages[activeStageIndex]
      ? project.stages[activeStageIndex]
      : null;

  const seoLocationsSuffix =
    project.locations && project.locations.length > 0
      ? ` — ${project.locations.map((loc) => loc.replace(/\.$/, '')).join(' & ')}`
      : '';

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title={`${project.title}${seoLocationsSuffix} | Epifanio Global Services Limited`}
        description={project.summary}
        canonicalPath={`/projects/${project.slug}`}
        ogImage={project.image}
        breadcrumbs={breadcrumbs}
      />

      {/* Header */}
      <section className="relative bg-[#082757] text-white py-16 md:py-22 border-b border-[#315E8C]/40 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <Link to="/projects" className="text-slate-300 hover:text-white">
                Projects
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">{project.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-1 bg-[#0E1724] border border-[#315E8C]/50 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold rounded-sm">
                {project.category}
              </span>
              {project.location && (
                <span className="px-2.5 py-1 bg-[#0E1724] border border-white/15 text-xs font-tech text-slate-200 uppercase tracking-wider flex items-center gap-1 rounded-sm">
                  <MapPin className="w-3.5 h-3.5 text-[#F9DA14]" /> {project.location}
                </span>
              )}
              {project.locations?.map((loc) => (
                <span
                  key={loc}
                  className="px-2.5 py-1 bg-[#0E1724] border border-white/15 text-xs font-tech text-slate-200 flex items-center gap-1.5 rounded-sm"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#F9DA14] flex-shrink-0" /> {loc}
                </span>
              ))}
              <span className="px-2.5 py-1 bg-[#0E1724] border border-white/15 text-xs font-tech text-slate-200 uppercase tracking-wider rounded-sm">
                {project.propertyType}
              </span>
              <span className="px-2.5 py-1 bg-[#F9DA14] text-xs font-tech text-[#082757] uppercase tracking-wider font-bold rounded-sm">
                {project.workStatus}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 8 Cols */}
            <div className="lg:col-span-8 space-y-8">
              <button
                type="button"
                onClick={() => setActiveStageIndex(0)}
                className="w-full block text-left group relative rounded-sm overflow-hidden border border-[#D3DCE5] shadow-sm bg-[#0E1724] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                aria-label={`Enlarge primary photograph for ${project.title}`}
              >
                <div className="aspect-4/3 max-h-[540px] w-full overflow-hidden flex items-center justify-center bg-[#0E1724]">
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="w-full h-full object-cover object-[center_35%] group-hover:scale-[1.02] transition-transform duration-300"
                    loading="eager"
                  />
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#082757]/90 border border-white/20 text-white text-xs font-tech uppercase font-semibold rounded-sm inline-flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-[#F9DA14]" /> View Full Image
                </span>
              </button>

              {/* Documented Project Stages */}
              {project.stages.length > 0 && (
                <div className="p-6 sm:p-8 bg-white border border-[#D3DCE5] rounded-sm space-y-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-tech uppercase tracking-wider text-[#315E8C] font-bold block">
                        Visual Work Sequence
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757]">
                        Documented Project Stages
                      </h2>
                    </div>
                    <span className="text-xs font-tech text-[#4F575B] inline-flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-[#315E8C]" />
                      {project.stages.length} Site {project.stages.length === 1 ? 'Photograph' : 'Photographs'}
                    </span>
                  </div>

                  {project.locations && project.locations.length > 1 && (
                    <div className="p-3.5 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5 text-xs text-[#4F575B]">
                      <Info className="w-4 h-4 text-[#315E8C] flex-shrink-0 mt-0.5" />
                      <span>
                        Combined Project Documentation: These photographs document works across{' '}
                        {project.locations.map((loc) => loc.replace(/\.$/, '')).join(' and ')} and are presented together without per-photograph facility attribution.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {project.stages.map((stageItem, idx) => (
                      <button
                        key={stageItem.image}
                        type="button"
                        onClick={() => setActiveStageIndex(idx)}
                        className="text-left group bg-[#F8FAFC] border border-[#D3DCE5] hover:border-[#082757] rounded-sm overflow-hidden flex flex-col cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                      >
                        <div className="relative aspect-4/3 w-full overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5]">
                          <img
                            src={stageItem.image}
                            alt={stageItem.alt}
                            width={stageItem.width}
                            height={stageItem.height}
                            className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech text-[#F9DA14] uppercase font-bold rounded-sm">
                            Stage 0{idx + 1} • {stageItem.stage}
                          </span>
                          <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#082757]/80 border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-4 h-4 text-[#F9DA14]" />
                          </span>
                        </div>
                        <div className="p-4 space-y-1">
                          <h3 className="font-heading text-lg uppercase font-bold text-[#082757]">
                            {stageItem.stage}
                          </h3>
                          <p className="text-xs text-[#4F575B] leading-relaxed">
                            {stageItem.caption}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-8 bg-white border border-[#D3DCE5] rounded-sm space-y-4 shadow-sm">
                <h2 className="font-heading text-2xl uppercase font-bold text-[#082757]">
                  Scope of Waterproofing Work Observed
                </h2>
                <div className="space-y-2.5 text-sm text-[#4F575B]">
                  {project.scope.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {Object.keys(project.specifications).length > 0 && (
                <div className="p-6 sm:p-8 bg-white border border-[#D3DCE5] rounded-sm space-y-4 shadow-sm">
                  <h2 className="font-heading text-2xl uppercase font-bold text-[#082757]">
                    Project Overview Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(project.specifications).map(([key, val]) => (
                      <div
                        key={key}
                        className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm"
                      >
                        <span className="text-xs font-tech text-[#315E8C] uppercase block font-bold">
                          {key}
                        </span>
                        <span className="text-sm text-[#082757] font-semibold mt-1 block">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Cols */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32 lg:self-start">
              <div className="p-6 bg-[#082757] text-white border border-[#315E8C]/40 rounded-sm space-y-4 shadow-md">
                <span className="text-[11px] uppercase font-tech text-[#F9DA14] font-bold tracking-wider block">
                  Project Enquiry
                </span>
                <h3 className="font-heading text-2xl uppercase font-bold text-white">
                  Planning a Waterproofing Project?
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Discuss your roof surface, leakage concerns, and property location with our team.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="w-full py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors shadow cursor-pointer text-center rounded-sm"
                >
                  REQUEST A FREE QUOTE
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  CHAT WITH US ON WHATSAPP
                </a>
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white font-tech font-semibold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center justify-center gap-2 border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F9DA14]" /> Call {primaryPhone.number}
                </a>
              </div>

              {project.serviceSlug && project.serviceName && (
                <div className="p-6 bg-white border border-[#D3DCE5] rounded-sm space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 text-[#315E8C]">
                    <Layers className="w-4 h-4" />
                    <span className="text-[11px] font-tech uppercase font-bold tracking-wider">
                      Related Service
                    </span>
                  </div>
                  <h4 className="font-heading text-xl uppercase font-bold text-[#082757]">
                    {project.serviceName}
                  </h4>
                  <p className="text-xs text-[#4F575B] leading-relaxed">
                    Learn how Epifanio Global Services Limited prepares roof decks, applies bituminous sheet membranes, and details critical roof junctions.
                  </p>
                  <Link
                    to={`/services/${project.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C]"
                  >
                    View Service Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {relatedProjects.length > 0 && (
                <div className="p-6 bg-white border border-[#D3DCE5] rounded-sm space-y-3 shadow-sm">
                  <h4 className="font-heading text-xl uppercase font-bold text-[#082757]">
                    More Waterproofing Projects
                  </h4>
                  <div className="space-y-2.5">
                    {relatedProjects.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/projects/${rel.slug}`}
                        className="p-3 rounded-sm bg-[#F8FAFC] hover:bg-[#082757] border border-[#D3DCE5] flex items-center justify-between text-xs font-semibold text-[#082757] hover:text-white transition-colors group"
                      >
                        <span className="line-clamp-1">{rel.title} — {rel.category}</span>
                        <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Project Stage Photographs */}
      {activeStagePhoto && activeStageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${activeStagePhoto.stage}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveStageIndex(null);
            }
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveStageIndex(null)}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            aria-label="Close photograph lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {stageCount > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevStage}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#082757]/80 hover:bg-[#082757] text-white border border-white/20 transition-colors z-50 cursor-pointer flex items-center justify-center"
                aria-label="Previous stage photograph"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNextStage}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#082757]/80 hover:bg-[#082757] text-white border border-white/20 transition-colors z-50 cursor-pointer flex items-center justify-center"
                aria-label="Next stage photograph"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-[#0E1724] border border-[#315E8C]/60 rounded-sm overflow-hidden shadow-2xl">
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] max-h-[65vh] overflow-hidden">
              <img
                src={activeStagePhoto.image}
                alt={activeStagePhoto.alt}
                width={activeStagePhoto.width}
                height={activeStagePhoto.height}
                className="max-h-[65vh] w-auto max-w-full object-contain p-2"
              />
            </div>

            <div className="p-5 bg-[#082757] border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-tech uppercase px-2 py-0.5 bg-[#F9DA14] text-[#082757] font-bold rounded-sm">
                    {activeStagePhoto.stage}
                  </span>
                  <span className="text-xs text-slate-300 font-tech">
                    Photo {activeStageIndex + 1} of {stageCount}
                  </span>
                </div>
                <h4 className="font-heading text-xl uppercase font-bold text-white">
                  {project.title}
                </h4>
                <p className="text-xs text-slate-200 max-w-xl">{activeStagePhoto.caption}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveStageIndex(null);
                  onOpenQuoteModal();
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer whitespace-nowrap"
              >
                REQUEST A FREE QUOTE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
