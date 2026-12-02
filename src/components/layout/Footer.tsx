import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageSquare,
  Globe
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { SERVICES } from '../../data/services';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

const QUICK_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Our Process', path: '/our-process' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const primaryPhone = COMPANY_INFO.phones[0];

  const whatsappUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${COMPANY_INFO.name}. I would like to discuss roofing and waterproofing requirements for my property.`
  )}`;

  return (
    <footer className="bg-[#0E1724] text-slate-300 border-t border-[#315E8C]/40 relative">
      {/* Conversion Callout Banner */}
      <div className="bg-[#082757] border-b border-white/10 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <span className="text-xs uppercase tracking-widest font-tech text-[#F9DA14] font-bold block">
              Roof Waterproofing Specialists • {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
            </span>
            <h3 className="text-2xl md:text-3xl font-heading font-bold uppercase text-white tracking-wide">
              READY TO PROTECT YOUR PROPERTY?
            </h3>
            <p className="text-sm text-slate-200 max-w-xl">
              Speak with {COMPANY_INFO.shortName} about your roofing and waterproofing requirements.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-6 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              REQUEST A FREE QUOTE
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm flex items-center gap-2 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageSquare className="w-4 h-4" />
              CHAT WITH US ON WHATSAPP
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Company Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block bg-white px-3.5 py-2 rounded-sm shadow-sm">
              <img
                src="/assets/epifanio/epifanio-logo-clean.png"
                alt={COMPANY_INFO.name}
                width={326}
                height={105}
                className="h-11 w-auto object-contain"
                loading="lazy"
              />
            </Link>

            <div>
              <p className="font-heading text-xl font-bold uppercase text-white tracking-wide">
                {COMPANY_INFO.name}
              </p>
              <p className="text-xs font-tech text-[#F9DA14] font-semibold tracking-wider mt-0.5">
                {COMPANY_INFO.brandTagline}
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Professional roof waterproofing specialists based in Lagos, Nigeria—delivering bituminous sheet membrane installation, flat and concrete roof waterproofing, leak detection and repairs, and durable terrace and parapet protection.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-white border-l-2 border-[#F9DA14] pl-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F9DA14] transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-white border-l-2 border-[#315E8C] pl-2.5">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-[#F9DA14] transition-colors flex items-start justify-between gap-2 group"
                  >
                    <span className="leading-snug">{service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#F9DA14] flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-white border-l-2 border-[#F9DA14] pl-2.5">
              Contact Information
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address.fullFormatted}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="font-semibold text-white hover:text-[#F9DA14] transition-colors"
                >
                  {primaryPhone.number}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-300 hover:text-[#F9DA14] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#315E8C] flex-shrink-0 mt-0.5" />
                <Link
                  to="/"
                  className="text-slate-300 hover:text-[#F9DA14] transition-colors break-all"
                >
                  www.epifanioglobalservices.com.ng
                </Link>
              </div>

              <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
                <Clock className="w-4 h-4 text-[#F9DA14] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Operating Hours</span>
                  <span className="text-slate-300 text-xs">{COMPANY_INFO.operatingHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>&copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved.</p>
            <p>
              Website Development by{' '}
              <a
                href="https://mindwareconsult.com.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#F9DA14] hover:underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9DA14] rounded-xs"
              >
                Mindware Consulting Ltd
              </a>
              .
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Notice
            </Link>
            <span className="text-white/20" aria-hidden="true">|</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
