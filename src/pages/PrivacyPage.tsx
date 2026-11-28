import { Link } from 'react-router-dom';
import { Shield, Info, Lock, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

export default function PrivacyPage() {
  const primaryPhone = COMPANY_INFO.phones[0];
  const breadcrumbs = [{ name: 'Privacy Notice', path: '/privacy' }];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Privacy Notice | Epifanio Global Services Limited"
        description="General website privacy notice for Epifanio Global Services Limited explaining how enquiry details entered in our contact or quote forms are formatted and handled."
        canonicalPath="/privacy"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Header */}
      <section className="relative bg-[#082757] text-white py-16 md:py-20 border-b border-[#315E8C]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
          >
            <Link to="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-white">Privacy Notice</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white leading-tight">
            Website Privacy Notice
          </h1>

          <p className="text-xs sm:text-sm text-slate-300">
            {COMPANY_INFO.name} • Lagos State, Nigeria
          </p>
        </div>
      </section>

      {/* 2. Content Body */}
      <section className="py-14 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed">
          {/* Status Banner */}
          <div className="p-5 bg-white border-l-4 border-[#F9DA14] border-y border-r border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
            <Info className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-heading text-lg uppercase font-bold text-[#082757]">
                General Website Privacy Notice (Pending Formal Legal Review)
              </h2>
              <p className="text-xs sm:text-sm text-[#4F575B]">
                This notice provides clear, practical information about how this website handles enquiry details. It serves as a general website privacy notice pending formal corporate legal review.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 space-y-7 shadow-xs">
            {/* Section 1 */}
            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] flex items-center gap-2 border-b border-[#D3DCE5] pb-2">
                <Shield className="w-5 h-5 text-[#315E8C]" />
                1. Information You May Provide
              </h2>
              <p>
                When you use the quote request modal or the contact enquiry form on this website, you may choose to enter details such as:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your full name and preferred contact method</li>
                <li>Your telephone or WhatsApp number and optional email address</li>
                <li>Your property location and selected waterproofing service</li>
                <li>A description of your roof condition, leak issue, or waterproofing requirements</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] border-b border-[#D3DCE5] pb-2">
                2. How Your Enquiry Details Are Used &amp; Dispatched
              </h2>
              <p>
                Information you enter on this website is used solely to help {COMPANY_INFO.name} understand your roofing or waterproofing enquiry, respond to your request, or discuss an inspection or quotation.
              </p>
              <p>
                This website prepares your enquiry message locally in your browser so you can send it directly via WhatsApp ({primaryPhone.number}) or your own email client ({COMPANY_INFO.email}), or reach us by phone. This website does not transmit or store form submissions in an online backend database.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] border-b border-[#D3DCE5] pb-2">
                3. Cookies, Analytics &amp; Tracking
              </h2>
              <p>
                This website does not load third-party analytics tools, advertising tracking pixels, or marketing cookies. Only standard technical requests required by your browser to load website pages, fonts, and linked services (such as when you choose to open WhatsApp or Google Maps) occur.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] flex items-center gap-2 border-b border-[#D3DCE5] pb-2">
                <Lock className="w-5 h-5 text-[#315E8C]" />
                4. Confidentiality &amp; Reasonable Care
              </h2>
              <p>
                When you contact us directly by phone, WhatsApp, or email, we treat your property details, location information, and enquiry correspondence with reasonable care and use them only to respond to your service enquiry and related project communications.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] border-b border-[#D3DCE5] pb-2">
                5. Contact Us About Privacy or Enquiry Details
              </h2>
              <p>
                If you have questions about this privacy notice or information you have shared with us directly, please contact {COMPANY_INFO.name} using our official details below:
              </p>

              <div className="p-5 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm space-y-2 text-xs sm:text-sm">
                <p className="font-heading text-lg font-bold uppercase text-[#082757]">
                  {COMPANY_INFO.name}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#315E8C] flex-shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address.fullFormatted}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#315E8C] flex-shrink-0" />
                  <a href={`tel:${primaryPhone.raw}`} className="text-[#082757] font-semibold hover:underline">
                    {primaryPhone.number}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#315E8C] flex-shrink-0" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#082757] font-semibold hover:underline break-all">
                    {COMPANY_INFO.email}
                  </a>
                </p>
                <p className="text-xs text-[#4F575B] pt-1">
                  Operating Hours: {COMPANY_INFO.operatingHours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
