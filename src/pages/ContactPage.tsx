import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm, ValidationError } from '@formspree/react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  HelpCircle,
  Loader2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { SERVICES } from '../data/services';
import SEO from '../components/common/SEO';

const GENERAL_ENQUIRY_VALUE = 'general-waterproofing-enquiry';

const CONTACT_FAQS = [
  {
    question: 'What details help most when requesting a waterproofing quote?',
    answer:
      'Sharing your property location, roof type (such as a concrete flat roof, terrace, balcony, or parapet area), whether the building is new or experiencing an active leak, and an approximate roof size helps us prepare a clearer initial response.'
  },
  {
    question: 'How is my enquiry sent when I submit this form?',
    answer:
      'When you submit this form, your enquiry details are transmitted directly through our website form service (Formspree) so our team can review your message and respond via your preferred contact method. You can also reach us directly by telephone or WhatsApp on +234 816 974 1333, or by email at info@epifanioglobalservices.com.ng.'
  },
  {
    question: 'Can I reach Epifanio Global Services Limited directly by phone or WhatsApp?',
    answer:
      'Yes. You can call or message us directly on +234 816 974 1333 during operating hours (08:00–18:00), or email info@epifanioglobalservices.com.ng.'
  }
];

const INITIAL_CONTACT_FORM_DATA = {
  fullName: '',
  phone: '',
  email: '',
  service: SERVICES[0]?.id || GENERAL_ENQUIRY_VALUE,
  projectLocation: '',
  description: '',
  preferredMethod: 'WhatsApp',
  privacyConsent: true
};

export default function ContactPage() {
  const [state, handleFormspreeSubmit, resetFormspree] = useForm('mkjrdvyp');
  const [formData, setFormData] = useState(INITIAL_CONTACT_FORM_DATA);
  const [errorMsg, setErrorMsg] = useState('');

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');

  const selectedServiceObj = SERVICES.find((s) => s.id === formData.service);
  const serviceTitle = selectedServiceObj
    ? selectedServiceObj.title
    : 'General Waterproofing Enquiry';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (state.submitting) {
      return;
    }

    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setErrorMsg('Please enter a valid phone or WhatsApp number (7 to 15 digits).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!formData.projectLocation.trim()) {
      setErrorMsg('Please enter the property location.');
      return;
    }

    if (!formData.description.trim()) {
      setErrorMsg('Please describe your roof or waterproofing requirement.');
      return;
    }

    if (!formData.privacyConsent) {
      setErrorMsg('Please acknowledge the Privacy Notice before submitting your enquiry.');
      return;
    }

    setErrorMsg('');

    try {
      await handleFormspreeSubmit(e);
    } catch {
      setErrorMsg(
        'We could not submit your enquiry right now. Please try again or contact us directly by telephone, WhatsApp, or email.'
      );
    }
  };

  const handleSendAnother = () => {
    setErrorMsg('');
    resetFormspree();
    setFormData(INITIAL_CONTACT_FORM_DATA);
  };

  const generateWhatsAppUrl = () => {
    const text = `Hello ${COMPANY_INFO.name}.
*Roofing & Waterproofing Enquiry:*
• *Full Name:* ${formData.fullName.trim()}
• *Phone Number:* ${formData.phone.trim()}
• *Email Address:* ${formData.email.trim() || 'Not provided'}
• *Service Required:* ${serviceTitle}
• *Property Location:* ${formData.projectLocation.trim()}
• *Project Description:* ${formData.description.trim()}
• *Preferred Follow-Up:* ${formData.preferredMethod}`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Waterproofing Enquiry: ${formData.fullName.trim()} - ${serviceTitle}`
    );
    const body = encodeURIComponent(
      `Hello ${COMPANY_INFO.name},\n\nFull Name: ${formData.fullName.trim()}\nPhone Number: ${formData.phone.trim()}\nEmail Address: ${formData.email.trim() || 'Not provided'}\nService Required: ${serviceTitle}\nProperty Location: ${formData.projectLocation.trim()}\nPreferred Follow-Up Method: ${formData.preferredMethod}\n\nProject / Roof Description:\n${formData.description.trim()}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const directWhatsAppHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I have a roofing or waterproofing enquiry and would like to speak with your team.'
  )}`;

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY_INFO.address.fullFormatted
  )}`;

  const breadcrumbs = [{ name: 'Contact', path: '/contact' }];
  const hasFormspreeError = Boolean(state.errors);
  const rawFormErrors = state.errors?.getFormErrors() ?? [];
  const hasTechnicalNetworkError = rawFormErrors.some((err) =>
    /failed to fetch|networkerror|load failed|unexpected response format|json/i.test(err.message)
  );
  const showErrorBanner = Boolean(errorMsg) || hasFormspreeError;

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Contact Epifanio Global Services Limited | Roof Waterproofing in Lagos"
        description="Contact Epifanio Global Services Limited at 3 Ogudu Road, Ojota, Lagos State, Nigeria. Call or WhatsApp +234 816 974 1333 or email info@epifanioglobalservices.com.ng."
        canonicalPath="/contact"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 border-b border-[#315E8C]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">Contact</span>
            </nav>

            <span className="block text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              {COMPANY_INFO.brandTagline}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              Contact Epifanio Global Services Limited
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              Have a roofing or waterproofing requirement? Get in touch with our team to discuss your property and the solution you may need.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Information & Interactive Enquiry Form */}
      <section className="py-16 md:py-20 border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                  Direct Contact Details
                </span>
                <h2 className="font-heading text-3xl uppercase font-bold text-[#082757]">
                  Reach Our Lagos Office
                </h2>
                <p className="text-sm text-[#4F575B] leading-relaxed">
                  Use any of our verified contact channels below or complete the enquiry form to send your message directly to our team.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 bg-white border border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
                  <MapPin className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#082757] block font-tech uppercase text-xs tracking-wider">
                      Office Address
                    </strong>
                    <span className="text-[#4F575B] mt-0.5 block">
                      {COMPANY_INFO.address.fullFormatted}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
                  <Phone className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#082757] block font-tech uppercase text-xs tracking-wider">
                      Telephone
                    </strong>
                    <a
                      href={`tel:${primaryPhone.raw}`}
                      className="text-[#082757] font-bold hover:text-[#315E8C] transition-colors mt-0.5 inline-block"
                    >
                      {primaryPhone.number}
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
                  <MessageSquare className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#082757] block font-tech uppercase text-xs tracking-wider">
                      WhatsApp
                    </strong>
                    <a
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#082757] font-bold hover:text-[#315E8C] transition-colors mt-0.5 inline-block"
                    >
                      {primaryPhone.number} — Start WhatsApp Chat
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
                  <Mail className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#082757] block font-tech uppercase text-xs tracking-wider">
                      Email
                    </strong>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#082757] font-medium hover:text-[#315E8C] transition-colors break-all mt-0.5 inline-block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#D3DCE5] rounded-sm flex items-start gap-3.5 shadow-xs">
                  <Clock className="w-5 h-5 text-[#082757] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#082757] block font-tech uppercase text-xs tracking-wider">
                      Operating Hours
                    </strong>
                    <p className="text-[#082757] font-semibold mt-0.5">
                      {COMPANY_INFO.operatingHours}
                    </p>
                    <p className="text-xs text-[#4F575B] mt-0.5">
                      Operating days are not separately specified; call or message ahead to confirm appointments.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#082757] text-white rounded-sm space-y-3 shadow-sm">
                <span className="text-xs font-tech text-[#F9DA14] uppercase font-bold tracking-wider block">
                  Direct WhatsApp Support
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Need to share roof photos or discuss a leak urgently? Message our team directly on WhatsApp.
                </p>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs rounded-sm transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 shadow-sm">
                <div className="border-b border-[#D3DCE5] pb-4 mb-6">
                  <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold">
                    Waterproofing Enquiry Form
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757] mt-1">
                    Discuss Your Roofing or Waterproofing Needs
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4F575B] mt-1 leading-relaxed">
                    Complete the fields below to submit your waterproofing enquiry directly to our team, or reach us anytime via WhatsApp, phone, or email.
                  </p>
                </div>

                {state.succeeded ? (
                  <div role="status" aria-live="polite" className="text-center py-8 space-y-5">
                    <div className="w-14 h-14 bg-[#082757] rounded-full flex items-center justify-center mx-auto text-[#F9DA14]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <h3 className="text-2xl font-heading font-bold uppercase text-[#082757]">
                      Enquiry Submitted Successfully
                    </h3>

                    <p className="text-sm text-[#4F575B] max-w-lg mx-auto leading-relaxed">
                      Thank you for contacting {COMPANY_INFO.name}. Your enquiry has been submitted successfully. Our team will review your message and get back to you using the contact details provided.
                    </p>

                    <p className="text-xs text-[#4F575B]">
                      Service: <strong className="text-[#082757]">{serviceTitle}</strong> • Location:{' '}
                      <strong className="text-[#082757]">{formData.projectLocation.trim()}</strong> • Preferred follow-up:{' '}
                      <strong className="text-[#082757]">{formData.preferredMethod}</strong>
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2 rounded-sm shadow-sm"
                      >
                        <MessageSquare className="w-4 h-4" /> Follow Up on WhatsApp
                      </a>
                      <a
                        href={generateMailtoUrl()}
                        className="w-full sm:w-auto px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2 rounded-sm shadow-sm"
                      >
                        <Mail className="w-4 h-4 text-[#F9DA14]" /> Email Us Directly
                      </a>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleSendAnother}
                        className="text-xs font-tech font-semibold uppercase text-[#315E8C] hover:text-[#082757] underline cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {/* Hidden metadata fields for Formspree */}
                    <input type="hidden" name="_subject" value="Epifanio Website — Contact Enquiry" />
                    <input type="hidden" name="source" value="Contact Page Enquiry Form" />
                    <input type="hidden" name="serviceTitle" value={serviceTitle} />

                    {showErrorBanner && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="p-3.5 bg-red-50 border border-red-300 rounded-sm space-y-2 text-xs text-red-800"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600 mt-0.5" />
                          <div className="space-y-1">
                            <p className="font-semibold">
                              {errorMsg ||
                                'We could not submit your enquiry right now. Please check your details and try again.'}
                            </p>
                            {!hasTechnicalNetworkError && (
                              <ValidationError errors={state.errors} className="text-red-700" />
                            )}
                          </div>
                        </div>
                        {hasFormspreeError && (
                          <p className="text-[11px] text-red-800 pl-6">
                            You can also contact us directly on{' '}
                            <a href={`tel:${primaryPhone.raw}`} className="font-bold underline">
                              {primaryPhone.number}
                            </a>
                            , via{' '}
                            <a
                              href={generateWhatsAppUrl()}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold underline"
                            >
                              WhatsApp
                            </a>
                            , or by emailing{' '}
                            <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold underline">
                              {COMPANY_INFO.email}
                            </a>
                            .
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                        >
                          Full Name <span className="text-[#315E8C]">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder="Your full name"
                          className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                        />
                        <ValidationError
                          prefix="Full Name"
                          field="fullName"
                          errors={state.errors}
                          className="text-xs text-red-700 mt-1"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                        >
                          Phone Number <span className="text-[#315E8C]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="e.g. +234 800 000 0000"
                          className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                        />
                        <ValidationError
                          prefix="Phone Number"
                          field="phone"
                          errors={state.errors}
                          className="text-xs text-red-700 mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                        >
                          Email Address <span className="text-[#315E8C]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                        />
                        <ValidationError
                          prefix="Email"
                          field="email"
                          errors={state.errors}
                          className="text-xs text-red-700 mt-1"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                        >
                          Service Required <span className="text-[#315E8C]">*</span>
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.title}
                            </option>
                          ))}
                          <option value={GENERAL_ENQUIRY_VALUE}>
                            General Waterproofing Enquiry
                          </option>
                        </select>
                        <ValidationError
                          prefix="Service"
                          field="service"
                          errors={state.errors}
                          className="text-xs text-red-700 mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                      >
                        Property Location <span className="text-[#315E8C]">*</span>
                      </label>
                      <input
                        id="contact-location"
                        name="projectLocation"
                        type="text"
                        required
                        value={formData.projectLocation}
                        onChange={(e) =>
                          setFormData({ ...formData, projectLocation: e.target.value })
                        }
                        placeholder="e.g. Ojota, Ikeja, Lekki, Victoria Island, Lagos"
                        className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                      />
                      <ValidationError
                        prefix="Property Location"
                        field="projectLocation"
                        errors={state.errors}
                        className="text-xs text-red-700 mt-1"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-description"
                        className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                      >
                        Message / Project Description <span className="text-[#315E8C]">*</span>
                      </label>
                      <textarea
                        id="contact-description"
                        name="description"
                        rows={4}
                        required
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        placeholder="Describe your roof type (e.g. flat concrete roof, terrace, balcony, parapet walls), whether you are planning new waterproofing or experiencing a leak, and approximate area if known..."
                        className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3.5 py-2.5 rounded-sm outline-none transition-colors"
                      />
                      <ValidationError
                        prefix="Project Description"
                        field="description"
                        errors={state.errors}
                        className="text-xs text-red-700 mt-1"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-2">
                        Preferred Follow-Up Method
                      </span>
                      <div className="flex flex-wrap gap-5 text-xs sm:text-sm text-[#4F575B]">
                        {['WhatsApp', 'Phone Call', 'Email'].map((method) => (
                          <label key={method} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="preferredMethod"
                              value={method}
                              checked={formData.preferredMethod === method}
                              onChange={(e) =>
                                setFormData({ ...formData, preferredMethod: e.target.value })
                              }
                              className="accent-[#082757]"
                            />
                            <span>{method}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1 flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        id="privacyConsent"
                        name="privacyConsent"
                        checked={formData.privacyConsent}
                        onChange={(e) =>
                          setFormData({ ...formData, privacyConsent: e.target.checked })
                        }
                        className="mt-1 accent-[#082757]"
                      />
                      <label
                        htmlFor="privacyConsent"
                        className="text-xs text-[#4F575B] leading-relaxed"
                      >
                        I consent to {COMPANY_INFO.name} using the details I submit to review and respond to this enquiry. View our{' '}
                        <Link to="/privacy" className="text-[#082757] font-semibold hover:underline">
                          Privacy Notice
                        </Link>
                        .
                      </label>
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button
                        type="submit"
                        disabled={state.submitting}
                        aria-busy={state.submitting}
                        className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] disabled:opacity-70 disabled:cursor-not-allowed text-[#082757] font-tech font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 rounded-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                      >
                        {state.submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Enquiry
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Office Location Strip */}
      <section className="py-14 bg-white border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 bg-[#F8FAFC] border border-[#D3DCE5] rounded-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <span className="text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold block">
                Office Location
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757]">
                Epifanio Global Services Limited — Lagos
              </h2>
              <p className="text-sm text-[#4F575B] leading-relaxed">
                Reach our team at our office address in Ojota, Lagos State, or contact us first on {primaryPhone.number} or {COMPANY_INFO.email} to discuss your roof inspection or waterproofing schedule.
              </p>
            </div>

            <div className="p-5 bg-white border border-[#D3DCE5] rounded-sm text-center space-y-2">
              <MapPin className="w-7 h-7 text-[#082757] mx-auto" />
              <p className="font-heading text-lg font-bold text-[#082757] uppercase">
                {COMPANY_INFO.address.street}
              </p>
              <p className="text-xs text-[#4F575B]">
                {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
              </p>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-tech text-[#082757] hover:text-[#315E8C] font-bold uppercase pt-1"
              >
                Open Address in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Helpful Contact FAQs */}
      <section className="py-16 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase tracking-widest text-[#315E8C] font-bold">
              <HelpCircle className="w-3.5 h-3.5" />
              Enquiry Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-[#082757]">
              Common Enquiry Questions
            </h2>
          </div>

          <div className="space-y-4">
            {CONTACT_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-[#D3DCE5] rounded-sm space-y-2 shadow-xs"
              >
                <h3 className="font-heading text-xl uppercase font-bold text-[#082757]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#4F575B] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final Enquiry CTA */}
      <section className="py-16 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            {COMPANY_INFO.name} • {COMPANY_INFO.brandPromise}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
            Prefer to Speak With Us Directly?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Call {primaryPhone.number} or message us on WhatsApp during operating hours ({COMPANY_INFO.operatingHours}).
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm inline-flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4" /> CALL {primaryPhone.displayShort}
            </a>
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm inline-flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" /> CHAT ON WHATSAPP
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
