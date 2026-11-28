import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Layers,
  Building2,
  Flame,
  Search,
  Umbrella,
  Wrench,
  MessageSquare
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { SERVICES } from '../../data/services';

interface HeaderProps {
  onOpenQuoteModal: () => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'bituminous-sheet-membrane-installation': <Layers className="w-4 h-4 text-[#082757]" />,
  'flat-roof-waterproofing': <Building2 className="w-4 h-4 text-[#082757]" />,
  'torch-applied-membrane-systems': <Flame className="w-4 h-4 text-[#082757]" />,
  'roof-leak-detection-repairs': <Search className="w-4 h-4 text-[#082757]" />,
  'terrace-parapet-balcony-waterproofing': <Umbrella className="w-4 h-4 text-[#082757]" />,
  'surface-preparation-membrane-detailing': <Wrench className="w-4 h-4 text-[#082757]" />
};

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services', hasDropdown: true },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Our Process', path: '/our-process' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const openedByHoverAtRef = useRef<number>(0);
  const location = useLocation();

  const primaryPhone = COMPANY_INFO.phones[0];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  // Close desktop dropdown & mobile menu on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsServicesOpen(false);
      }
      if (navRef.current && !navRef.current.contains(target)) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isPathActive = (linkPath: string): boolean => {
    if (linkPath === '/') return location.pathname === '/';
    if (linkPath === '/services') {
      return location.pathname === '/services' || location.pathname.startsWith('/services/');
    }
    if (linkPath === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    if (linkPath === '/blog') {
      return location.pathname === '/blog' || location.pathname.startsWith('/blog/');
    }
    return location.pathname === linkPath;
  };

  const whatsappDirectUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${COMPANY_INFO.name}. I would like to enquire about your roof waterproofing services.`
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Corporate Utility Bar */}
      <div className="bg-[#082757] text-slate-200 text-xs py-2 px-4 border-b border-[#315E8C]/40 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F9DA14]" />
              <span>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#F9DA14]" />
              <span>{COMPANY_INFO.operatingHours}</span>
            </span>
          </div>

          <div className="flex items-center space-x-5">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="flex items-center gap-1.5 text-white hover:text-[#F9DA14] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#F9DA14]" />
              <span>{primaryPhone.displayShort}</span>
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-[#F9DA14] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F9DA14]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={`w-full py-3 transition-colors duration-200 border-b ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-[#D3DCE5] shadow-md'
            : 'bg-white border-[#D3DCE5]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082757] rounded-sm"
            aria-label={`${COMPANY_INFO.name} - Return to Homepage`}
          >
            <img
              src="/assets/epifanio/epifanio-logo-clean.png"
              alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.brandTagline}`}
              width={326}
              height={105}
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
              loading="eager"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = isPathActive(link.path);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => {
                      if (!isServicesOpen) {
                        openedByHoverAtRef.current = Date.now();
                        setIsServicesOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      openedByHoverAtRef.current = 0;
                      setIsServicesOpen(false);
                    }}
                  >
                    <div className="flex items-center">
                      <Link
                        to={link.path}
                        onClick={() => {
                          openedByHoverAtRef.current = 0;
                          setIsServicesOpen(false);
                        }}
                        className={`pl-3 pr-1 py-2 text-sm font-semibold transition-colors rounded-l-sm relative ${
                          isActive
                            ? 'text-[#082757] bg-[#F8FAFC]'
                            : 'text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {link.name}
                        {isActive && (
                          <span className="absolute bottom-0 inset-x-2 h-0.5 bg-[#F9DA14]" aria-hidden="true" />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          const openedByHoverRecently =
                            openedByHoverAtRef.current > 0 &&
                            Date.now() - openedByHoverAtRef.current < 300;
                          openedByHoverAtRef.current = 0;
                          if (openedByHoverRecently) {
                            setIsServicesOpen(true);
                            return;
                          }
                          setIsServicesOpen((prev) => !prev);
                        }}
                        aria-expanded={isServicesOpen}
                        aria-haspopup="true"
                        aria-label="Toggle Services menu"
                        className={`pl-1 pr-2.5 py-2 text-sm transition-colors rounded-r-sm cursor-pointer ${
                          isActive || isServicesOpen
                            ? 'text-[#082757] bg-[#F8FAFC]'
                            : 'text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isServicesOpen ? 'rotate-180 text-[#315E8C]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Services Mega Dropdown */}
                    {isServicesOpen && (
                      <div
                        className="absolute top-full left-0 w-[600px] -ml-20 bg-white border border-[#D3DCE5] shadow-xl p-5 grid grid-cols-2 gap-2.5 z-50 rounded-sm"
                        role="menu"
                      >
                        <div className="col-span-2 pb-2.5 mb-1 border-b border-[#D3DCE5] flex justify-between items-center">
                          <span className="text-xs uppercase tracking-wider font-tech text-[#082757] font-bold">
                            Roof Waterproofing Services
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="text-xs text-[#315E8C] hover:text-[#082757] font-semibold flex items-center gap-1 hover:underline"
                          >
                            View All Services <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>

                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            role="menuitem"
                            className="p-2.5 rounded-sm hover:bg-[#F8FAFC] border border-transparent hover:border-[#D3DCE5] flex items-start gap-3 transition-colors group"
                          >
                            <div className="mt-0.5 p-2 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] group-hover:border-[#315E8C] group-hover:bg-[#F9DA14]/15 transition-colors flex-shrink-0">
                              {SERVICE_ICONS[service.id] ?? <Layers className="w-4 h-4 text-[#082757]" />}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors leading-snug">
                                {service.title}
                              </p>
                              <p className="text-[11px] text-[#4F575B] line-clamp-2 mt-0.5 leading-relaxed">
                                {service.shortDescription}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-semibold transition-colors rounded-sm relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#082757] bg-[#F8FAFC]'
                      : 'text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-[#F9DA14]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Quote CTA */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-xs xl:text-sm font-bold uppercase tracking-wider text-[#082757] bg-[#F9DA14] hover:bg-[#E5C70E] transition-colors rounded-sm shadow-sm cursor-pointer font-tech whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
            >
              REQUEST A FREE QUOTE
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#082757] bg-[#F9DA14] hover:bg-[#E5C70E] rounded-sm font-tech cursor-pointer whitespace-nowrap"
            >
              Free Quote
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#082757] hover:bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082757] cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-t border-[#D3DCE5] px-4 pt-4 pb-6 space-y-4 max-h-[calc(100vh-4.5rem)] overflow-y-auto shadow-lg"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = isPathActive(link.path);

                if (link.hasDropdown) {
                  return (
                    <div key={link.name} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Link
                          to={link.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex-1 px-3 py-2.5 text-sm font-semibold rounded-sm ${
                            isActive
                              ? 'text-[#082757] bg-[#F8FAFC] border-l-4 border-[#F9DA14]'
                              : 'text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                          aria-expanded={isMobileServicesOpen}
                          aria-label="Expand service links"
                          className="p-2.5 text-[#082757] hover:bg-[#F8FAFC] rounded-sm cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isMobileServicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {isMobileServicesOpen && (
                        <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#D3DCE5] ml-3">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.id}
                              to={`/services/${service.slug}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="px-3 py-2 text-xs font-medium text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC] rounded-sm flex items-center justify-between gap-2"
                            >
                              <span>{service.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#315E8C] flex-shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2.5 text-sm font-semibold rounded-sm ${
                      isActive
                        ? 'text-[#082757] bg-[#F8FAFC] border-l-4 border-[#F9DA14]'
                        : 'text-[#4F575B] hover:text-[#082757] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Contact Info Summary */}
            <div className="pt-3 border-t border-[#D3DCE5] text-xs text-[#4F575B] space-y-1.5 px-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#315E8C]" />
                <span>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.country} • {COMPANY_INFO.operatingHours}</span>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 text-[#082757] hover:underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#315E8C]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>

            {/* Mobile Action CTAs */}
            <div className="pt-3 border-t border-[#D3DCE5] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full py-3 text-center text-sm font-bold uppercase tracking-wider text-[#082757] bg-[#F9DA14] hover:bg-[#E5C70E] rounded-sm font-tech cursor-pointer"
              >
                REQUEST A FREE QUOTE
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 text-center text-sm font-bold text-[#082757] bg-[#25D366] hover:bg-[#1EBE5B] transition-colors rounded-sm flex items-center justify-center gap-2 font-tech uppercase tracking-wider"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${primaryPhone.raw}`}
                className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#082757] hover:bg-[#0C326E] transition-colors rounded-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#F9DA14]" />
                Call {primaryPhone.displayShort}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
