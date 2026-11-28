import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ArrowRight,
  MessageSquare,
  Camera,
  ShieldCheck,
  FolderOpen
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';
import { GalleryItem } from '../types';

interface GalleryPageProps {
  onOpenQuoteModal: () => void;
}

export default function GalleryPage({ onOpenQuoteModal }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const availableCategories = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)));
  const categories = availableCategories.length > 0 ? ['All', ...availableCategories] : [];

  const availableStatuses = Array.from(new Set(GALLERY_ITEMS.map((item) => item.workStatus)));
  const statuses = availableStatuses.length > 0 ? ['All', ...availableStatuses] : [];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || item.workStatus === selectedStatus;
    return matchesCategory && matchesStatus;
  });

  const handleNext = () => {
    if (activeImageIndex === null || filteredItems.length === 0) return;
    setActiveImageIndex((activeImageIndex + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (activeImageIndex === null || filteredItems.length === 0) return;
    setActiveImageIndex(
      (activeImageIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === 'Escape') setActiveImageIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex, filteredItems.length]);

  useEffect(() => {
    if (activeImageIndex !== null) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
      return () => window.clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [activeImageIndex !== null]);

  const activeItem: GalleryItem | null =
    activeImageIndex !== null && filteredItems[activeImageIndex]
      ? filteredItems[activeImageIndex]
      : null;

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I would like to discuss roof waterproofing services for my property.'
  )}`;

  const breadcrumbs = [{ name: 'Gallery', path: '/gallery' }];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Our Gallery | Roofing & Waterproofing Project Archive | Epifanio Global Services"
        description="Authentic project gallery for Epifanio Global Services Limited in Lagos, documenting torch-applied bituminous sheet membranes, concrete flat roofs, metal roof seams, and completed installations."
        canonicalPath="/gallery"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 border-b border-[#315E8C]/40 overflow-hidden">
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
              <span className="text-white">Gallery</span>
            </nav>

            <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              Verified Field Work &amp; Completed Waterproofing Installations
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              Our Project Gallery
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              Visual documentation from genuine Epifanio Global Services Limited sites—covering surface preparation, membrane torch application, perimeter parapet detailing, and completed waterproofing installations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Gallery Introduction */}
      <section className="py-12 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757]">
              Authentic Roofing &amp; Waterproofing Photography
            </h2>
            <p className="text-sm text-[#4F575B] leading-relaxed">
              Every photograph in this archive shows verified field work—clearly distinguished between active installation stages and completed waterproofing surfaces, with project grouping links where applicable.
            </p>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm flex items-start gap-2.5 text-xs text-[#4F575B] max-w-sm">
            <ShieldCheck className="w-4 h-4 text-[#082757] flex-shrink-0 mt-0.5" />
            <span>
              Zero stock photography: only verified Epifanio Global Services Limited installation and finished-work site records.
            </span>
          </div>
        </div>
      </section>

      {/* Category & Work-Status Filter Bar */}
      {categories.length > 0 && (
        <section className="bg-white border-b border-[#D3DCE5] sticky top-[65px] sm:top-[69px] md:top-[102px] lg:top-[106px] z-20 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
            <div className="flex items-center justify-between overflow-x-auto gap-4">
              <div className="flex items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveImageIndex(null);
                    }}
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
                {filteredItems.length} {filteredItems.length === 1 ? 'Photograph' : 'Photographs'}
              </span>
            </div>

            {statuses.length > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D3DCE5]/70">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-tech uppercase tracking-wider text-[#315E8C] font-bold mr-1">
                    Stage Type:
                  </span>
                  {statuses.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(status);
                        setActiveImageIndex(null);
                      }}
                      className={`px-2.5 py-1 text-[11px] font-tech uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                        selectedStatus === status
                          ? 'bg-[#315E8C] text-white font-bold'
                          : 'bg-[#F8FAFC] text-[#4F575B] border border-[#D3DCE5] hover:text-[#082757]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <Link
                  to="/projects"
                  className="text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] inline-flex items-center gap-1"
                >
                  Browse Grouped Projects <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Image Gallery Grid */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-sm group"
                >
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className="text-left block w-full relative aspect-4/3 overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                    aria-label={`Open full view: ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1724]/80 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-tech uppercase font-bold rounded-sm ${
                          item.workStatus === 'Completed Work'
                            ? 'bg-[#F9DA14] text-[#082757]'
                            : 'bg-[#082757]/90 text-[#F9DA14]'
                        }`}
                      >
                        {item.workStatus}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#082757]/80 border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4 text-[#F9DA14]" />
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                      <span className="px-2 py-0.5 bg-[#0E1724]/85 border border-white/15 text-[10px] font-tech uppercase tracking-wider rounded-sm">
                        {item.stage}
                      </span>
                      <span className="text-[10px] font-tech uppercase text-slate-200 bg-[#0E1724]/75 px-2 py-0.5 rounded-sm">
                        {item.category}
                      </span>
                    </div>
                  </button>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-xl font-bold uppercase text-[#082757] leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4F575B] mt-1.5 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#D3DCE5] flex items-center justify-between gap-2 text-[11px] font-tech">
                      {item.projectSlug && item.projectTitle ? (
                        <Link
                          to={`/projects/${item.projectSlug}`}
                          className="font-bold uppercase text-[#082757] hover:text-[#315E8C] inline-flex items-center gap-1"
                        >
                          <FolderOpen className="w-3.5 h-3.5 text-[#315E8C]" />
                          {item.projectTitle}
                        </Link>
                      ) : (
                        <span className="uppercase text-[#315E8C] font-semibold">
                          Site Material Record
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className="font-bold uppercase text-[#315E8C] hover:text-[#082757] cursor-pointer"
                      >
                        Expand Photo
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto bg-white border border-[#D3DCE5] rounded-sm p-8 sm:p-12 text-center space-y-6 shadow-sm">
              <div className="w-16 h-16 mx-auto rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
                <Camera className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-2xl mx-auto">
                <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                  No Matching Photographs
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
                  Reset Filters to View All Site Photographs
                </h2>
                <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                  No photographs matched the combined category and stage filter selection.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStatus('All');
                }}
                className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
              >
                Show All Photographs
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveImageIndex(null);
            }
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveImageIndex(null)}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            aria-label="Close image lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#082757]/80 hover:bg-[#082757] text-white border border-white/20 transition-colors z-50 cursor-pointer flex items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#082757]/80 hover:bg-[#082757] text-white border border-white/20 transition-colors z-50 cursor-pointer flex items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-[#0E1724] border border-[#315E8C]/60 rounded-sm overflow-hidden shadow-2xl">
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] max-h-[65vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[65vh] w-auto max-w-full object-contain p-2"
              />
            </div>

            <div className="p-5 bg-[#082757] border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-tech uppercase px-2 py-0.5 bg-[#F9DA14] text-[#082757] font-bold rounded-sm">
                    {activeItem.workStatus}
                  </span>
                  <span className="text-[10px] font-tech uppercase px-2 py-0.5 bg-[#0E1724] text-white font-semibold rounded-sm">
                    {activeItem.stage}
                  </span>
                  <span className="text-xs text-slate-300 font-tech">
                    Image {activeImageIndex + 1} of {filteredItems.length}
                  </span>
                </div>
                <h4 className="font-heading text-xl uppercase font-bold text-white">
                  {activeItem.title}
                </h4>
                <p className="text-xs text-slate-200 max-w-xl">{activeItem.caption}</p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
                {activeItem.projectSlug && (
                  <Link
                    to={`/projects/${activeItem.projectSlug}`}
                    onClick={() => setActiveImageIndex(null)}
                    className="flex-1 sm:flex-none text-center px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm whitespace-nowrap"
                  >
                    View Project
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(null);
                    onOpenQuoteModal();
                  }}
                  className="flex-1 sm:flex-none px-5 py-2.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                >
                  REQUEST A FREE QUOTE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Conversion Section */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
            Need Help Protecting Your Roof or Terrace?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us about your roof condition, flat slab, terrace, or leakage issue to discuss a practical waterproofing solution.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenQuoteModal}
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
