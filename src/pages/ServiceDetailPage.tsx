import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  ChevronDown,
  AlertCircle,
  Building2,
  ShieldCheck,
  Search
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface ServiceDetailPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

export default function ServiceDetailPage({ onOpenQuoteModal }: ServiceDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = SERVICES.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return (
      <div className="bg-[#F8FAFC] text-[#4F575B]">
        <SEO
          title="Service Not Found"
          description="The requested waterproofing service could not be found. Browse all specialist roofing and waterproofing services from Epifanio Global Services Limited."
          canonicalPath={`/services/${slug || ''}`}
          noIndex={true}
        />
        <section className="py-20 md:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 bg-white border border-[#D3DCE5] rounded-sm p-10 shadow-sm">
            <div className="w-14 h-14 mx-auto rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757]">
              <Search className="w-7 h-7" />
            </div>
            <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
              Service Route Not Found
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
              Requested Service Page Was Not Found
            </h1>
            <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
              The service URL you visited does not match one of our current specialist waterproofing services. You can browse all six services below or request a quotation directly.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/services"
                className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-sm rounded-sm transition-colors"
              >
                View All Waterproofing Services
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

  const relatedServices = SERVICES.filter((s) =>
    service.relatedServiceIds.includes(s.id)
  );
  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');

  const breadcrumbs = [
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` }
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    name: service.title,
    description: service.fullDescription,
    url: `${COMPANY_INFO.website}/services/${service.slug}`,
    provider: {
      '@type': ['RoofingContractor', 'LocalBusiness'],
      name: COMPANY_INFO.name,
      telephone: primaryPhone.raw,
      email: COMPANY_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY_INFO.address.street,
        addressLocality: COMPANY_INFO.address.city,
        addressRegion: COMPANY_INFO.address.state,
        addressCountry: COMPANY_INFO.address.countryCode
      }
    },
    areaServed: {
      '@type': 'State',
      name: 'Lagos State'
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Epifanio Global Services Limited. I am enquiring about "${service.title}" in Lagos. Please share how we can discuss my roof requirements.`
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        ogImage={service.heroImage}
        schema={serviceSchema}
        breadcrumbs={breadcrumbs}
      />

      {/* 1 & 2. Breadcrumb Navigation & Service Hero */}
      <section className="relative bg-[#082757] text-white py-14 md:py-20 border-b border-[#315E8C]/40 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
              >
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-slate-400" aria-hidden="true">
                  &rarr;
                </span>
                <Link to="/services" className="text-slate-300 hover:text-white transition-colors">
                  Services
                </Link>
                <span className="text-slate-400" aria-hidden="true">
                  &rarr;
                </span>
                <span className="text-white">{service.title}</span>
              </nav>

              <span className="inline-block px-3 py-1 bg-[#0E1724] border border-[#315E8C]/60 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-bold rounded-sm">
                {service.category}
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
                {service.shortDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(service.id)}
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

            {/* Illustrative Service Image */}
            <div className="lg:col-span-5">
              <div className="bg-[#0E1724] border border-[#315E8C]/60 rounded-sm overflow-hidden shadow-2xl">
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    width={1200}
                    height={896}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#0E1724] border-t border-white/10 text-[11px] font-tech text-slate-300 flex items-center justify-between gap-2">
                  <span>Illustrative Waterproofing Reference</span>
                  <span className="text-[#F9DA14] font-semibold">Lagos, Nigeria</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sticky Sidebar */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 8 Columns */}
            <div className="lg:col-span-8 space-y-10">
              {/* 3. Detailed Service Explanation */}
              <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-4 shadow-sm">
                <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-wider block">
                  Service Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                  What This Service Involves
                </h2>
                <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              {/* 4. Key Benefits */}
              <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-wider block">
                    Key Benefits
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757] mt-1">
                    How This Service Protects Your Property
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#4F575B] leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Applications */}
              <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-wider block">
                    Suitable Applications
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757] mt-1">
                    Where This Waterproofing Service Is Used
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4F575B] mt-1">
                    Suitability depends on roof condition, drainage layout, and project requirements confirmed during assessment.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#4F575B]">
                  {service.typicalApplications.map((app, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm"
                    >
                      <Building2 className="w-4 h-4 text-[#315E8C] flex-shrink-0 mt-1" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Installation or Service Considerations */}
              <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex items-center gap-2 text-[#082757]">
                  <AlertCircle className="w-5 h-5 text-[#315E8C] flex-shrink-0" />
                  <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold">
                    Installation &amp; Service Considerations
                  </h2>
                </div>
                <p className="text-sm text-[#4F575B] leading-relaxed">
                  Achieving dependable waterproofing requires attention to site inspection, surface preparation, appropriate material selection, sound workmanship, and perimeter detailing. Important considerations for this service include:
                </p>
                <ul className="space-y-2.5 text-sm text-[#4F575B]">
                  {service.considerations.map((con, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#082757] flex-shrink-0 mt-1" />
                      <span className="leading-relaxed">{con}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to="/our-process"
                    className="inline-flex items-center gap-1.5 text-xs font-tech font-bold uppercase text-[#082757] hover:text-[#315E8C] hover:underline"
                  >
                    See How Our Six-Stage Process Works <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* 7. Frequently Asked Questions */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-5 shadow-sm">
                  <div>
                    <span className="text-xs uppercase font-tech text-[#315E8C] font-bold tracking-wider block">
                      Common Questions
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757] mt-1">
                      Frequently Asked Questions
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div
                          key={idx}
                          className="bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full text-left p-4 flex items-center justify-between gap-4 text-[#082757] hover:text-[#315E8C] text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#315E8C] transition-transform flex-shrink-0 ${
                                isOpen ? 'rotate-180 text-[#082757]' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 pt-3 text-sm text-[#4F575B] leading-relaxed border-t border-[#D3DCE5] bg-white">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Columns: Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32 lg:self-start">
              {/* Quote CTA Card */}
              <div className="p-6 bg-[#082757] text-white border border-[#315E8C]/40 rounded-sm space-y-4 shadow-md">
                <span className="text-[11px] uppercase font-tech text-[#F9DA14] font-bold tracking-wider block">
                  Request an Estimate
                </span>
                <h3 className="font-heading text-2xl uppercase font-bold text-white leading-tight">
                  Quote for {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Share your roof type, property location in Lagos or surrounding areas, and approximate size so our team can review your requirements.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(service.id)}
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
                  Chat on WhatsApp
                </a>
                <div className="pt-3 border-t border-white/15 text-center">
                  <span className="text-[11px] text-slate-300 block">
                    Telephone ({COMPANY_INFO.operatingHours})
                  </span>
                  <a
                    href={`tel:${primaryPhone.raw}`}
                    className="inline-flex items-center gap-1.5 text-sm font-tech font-bold text-[#F9DA14] hover:underline mt-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {primaryPhone.number}
                  </a>
                </div>
              </div>

              {/* 8. Related Services */}
              {relatedServices.length > 0 && (
                <div className="p-6 bg-white border border-[#D3DCE5] rounded-sm space-y-4 shadow-sm">
                  <h3 className="font-heading text-xl uppercase font-bold text-[#082757]">
                    Related Waterproofing Services
                  </h3>
                  <div className="space-y-2.5">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/services/${rel.slug}`}
                        className="p-3 rounded-sm bg-[#F8FAFC] hover:bg-[#082757] border border-[#D3DCE5] hover:border-[#082757] flex items-center justify-between gap-2 text-xs sm:text-sm text-[#082757] hover:text-white font-semibold transition-colors group"
                      >
                        <span className="leading-snug">{rel.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#315E8C] group-hover:text-[#F9DA14] flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Brand Assurance Card */}
              <div className="p-6 bg-white border border-[#D3DCE5] rounded-sm text-center space-y-3 shadow-sm">
                <img
                  src="/assets/epifanio/epifanio-logo-clean.png"
                  alt="Epifanio Global Services Limited"
                  width={326}
                  height={105}
                  className="h-11 w-auto mx-auto object-contain"
                  loading="lazy"
                />
                <p className="text-xs font-tech font-bold uppercase text-[#082757] tracking-wider">
                  {COMPANY_INFO.brandTagline}
                </p>
                <p className="text-xs text-[#4F575B] leading-relaxed">
                  {COMPANY_INFO.address.fullFormatted}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 9. Bottom Conversion Section */}
      <section className="py-16 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Discuss Your Roofing Requirements
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
            Ready to Discuss {service.title}?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Speak with Epifanio Global Services Limited to arrange an assessment or request a tailored quotation for your property.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal(service.id)}
              className="px-8 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg cursor-pointer"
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
