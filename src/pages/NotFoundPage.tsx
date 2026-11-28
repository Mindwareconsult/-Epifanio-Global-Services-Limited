import { Link } from 'react-router-dom';
import { Home, Layers, Mail, ArrowRight, FileQuestion } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface NotFoundPageProps {
  onOpenQuoteModal: () => void;
}

export default function NotFoundPage({ onOpenQuoteModal }: NotFoundPageProps) {
  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title={`404 — Page Not Found | ${COMPANY_INFO.name}`}
        description="The requested page could not be found on the Epifanio Global Services Limited website."
        canonicalPath="/404"
        noIndex={true}
      />

      {/* Header Band */}
      <section className="bg-[#082757] text-white py-14 md:py-20 border-b border-[#315E8C]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
          >
            <Link to="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-white">Page Not Found</span>
          </nav>

          <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
            {COMPANY_INFO.name}
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
            404 — Page Not Found
          </h1>
        </div>
      </section>

      {/* Main Content Card */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D3DCE5] rounded-sm p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 mx-auto rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
              <FileQuestion className="w-8 h-8" />
            </div>

            <div className="space-y-3 max-w-xl mx-auto">
              <h2 className="font-heading text-3xl uppercase font-bold text-[#082757]">
                We Could Not Find That Page
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                The page or address you entered could not be found or may have moved. Use one of the links below to return to our main sections or request a waterproofing quotation directly.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                to="/"
                className="px-5 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4 text-[#F9DA14]" />
                Homepage
              </Link>
              <Link
                to="/services"
                className="px-5 py-3 bg-[#F8FAFC] hover:bg-white border border-[#D3DCE5] hover:border-[#082757] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4 text-[#315E8C]" />
                Our Services
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 bg-[#F8FAFC] hover:bg-white border border-[#D3DCE5] hover:border-[#082757] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#315E8C]" />
                Contact Us
              </Link>
            </div>

            <div className="pt-4 border-t border-[#D3DCE5]">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm rounded-sm transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
              >
                REQUEST A FREE QUOTE
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
