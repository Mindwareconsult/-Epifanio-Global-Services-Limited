import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { X, Send, MessageSquare, Phone, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { SERVICES } from '../../data/services';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ id: s.id, title: s.title })),
  { id: 'general-waterproofing-enquiry', title: 'General Waterproofing Enquiry' }
];

const ROOF_TYPES = [
  'Not specified',
  'Flat Concrete Roof',
  'Terrace / Roof Deck',
  'Parapet Wall / Balcony',
  'Commercial / Industrial Roof',
  'Pitched / Sloped Roof',
  'Other'
];

const TIMELINE_OPTIONS = [
  'Not specified',
  'Immediate / Urgent Leak',
  'Within 2–4 weeks',
  'Within 1–3 months',
  'Planning / Budgeting Stage'
];

function resolveInitialService(preselected?: string): string {
  if (!preselected) return SERVICE_OPTIONS[0].id;
  const match = SERVICE_OPTIONS.find(
    (opt) =>
      opt.id === preselected ||
      opt.title.toLowerCase() === preselected.toLowerCase()
  );
  return match ? match.id : 'general-waterproofing-enquiry';
}

const INITIAL_FORM_DATA = {
  fullName: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0].id,
  propertyLocation: '',
  roofType: 'Not specified',
  estimatedArea: '',
  timeline: 'Not specified',
  projectDescription: '',
  preferredContact: 'WhatsApp'
};

export default function QuoteModal({ isOpen, onClose, preselectedService }: QuoteModalProps) {
  const [state, handleFormspreeSubmit, resetFormspree] = useForm('mkjrdvyp');
  const [formData, setFormData] = useState({
    ...INITIAL_FORM_DATA,
    service: resolveInitialService(preselectedService)
  });

  const [errorMsg, setErrorMsg] = useState('');

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const resetFormspreeRef = useRef(resetFormspree);
  resetFormspreeRef.current = resetFormspree;

  const primaryPhone = COMPANY_INFO.phones[0];

  const resetAndClose = useCallback(() => {
    setErrorMsg('');
    resetFormspreeRef.current();
    setFormData({
      ...INITIAL_FORM_DATA,
      service: resolveInitialService(undefined)
    });
    onClose();
  }, [onClose]);

  const handleSubmitAnother = () => {
    setErrorMsg('');
    resetFormspreeRef.current();
    setFormData({
      ...INITIAL_FORM_DATA,
      service: resolveInitialService(preselectedService)
    });
    window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 10);
  };

  // Keep preselected service synced, reset prior Formspree state on reopen, and manage focus restoration
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      resetFormspreeRef.current();
      setFormData((prev) => ({
        ...prev,
        service: resolveInitialService(preselectedService)
      }));
      setErrorMsg('');

      const focusTimer = window.setTimeout(() => {
        firstInputRef.current?.focus();
      }, 10);
      return () => window.clearTimeout(focusTimer);
    }

    if (!isOpen && previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen, preselectedService]);

  // Escape dismissal & keyboard focus trapping while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        resetAndClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, resetAndClose]);

  if (!isOpen) return null;

  const selectedServiceObj = SERVICE_OPTIONS.find((s) => s.id === formData.service);
  const serviceTitle = selectedServiceObj ? selectedServiceObj.title : 'General Waterproofing Enquiry';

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
      setErrorMsg('Please enter a valid phone number (7 to 15 digits).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!formData.propertyLocation.trim()) {
      setErrorMsg('Please enter the property location.');
      return;
    }

    if (!formData.projectDescription.trim()) {
      setErrorMsg('Please describe your roofing or waterproofing requirements.');
      return;
    }

    setErrorMsg('');

    try {
      await handleFormspreeSubmit(e);
    } catch {
      setErrorMsg(
        'We could not submit your quote request right now. Please try again or contact us directly by phone, WhatsApp, or email.'
      );
    }
  };

  const generateWhatsAppUrl = () => {
    const text = `Hello ${COMPANY_INFO.name}.
*Roof Waterproofing Quote Enquiry:*
• *Full Name:* ${formData.fullName.trim()}
• *Phone Number:* ${formData.phone.trim()}
• *Email Address:* ${formData.email.trim() || 'Not provided'}
• *Service Required:* ${serviceTitle}
• *Property Location:* ${formData.propertyLocation.trim()}
• *Roof Type:* ${formData.roofType}
• *Estimated Roof Area:* ${formData.estimatedArea.trim() || 'Not specified'}
• *Project Timeline:* ${formData.timeline}
• *Preferred Follow-Up:* ${formData.preferredContact}
• *Project Description:* ${formData.projectDescription.trim()}`;

    return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Waterproofing Quote Enquiry: ${formData.fullName.trim()} - ${serviceTitle}`
    );
    const body = encodeURIComponent(`Full Name: ${formData.fullName.trim()}
Phone Number: ${formData.phone.trim()}
Email Address: ${formData.email.trim() || 'Not provided'}
Service Required: ${serviceTitle}
Property Location: ${formData.propertyLocation.trim()}
Roof Type: ${formData.roofType}
Estimated Roof Area: ${formData.estimatedArea.trim() || 'Not specified'}
Project Timeline: ${formData.timeline}
Preferred Contact Method: ${formData.preferredContact}

Project Description:
${formData.projectDescription.trim()}`);

    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const hasFormspreeError = Boolean(state.errors);
  const rawFormErrors = state.errors?.getFormErrors() ?? [];
  const hasTechnicalNetworkError = rawFormErrors.some((err) =>
    /failed to fetch|networkerror|load failed|unexpected response format|json/i.test(err.message)
  );
  const showErrorBanner = Boolean(errorMsg) || hasFormspreeError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1724]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          resetAndClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl bg-white border border-[#D3DCE5] shadow-2xl rounded-sm max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 bg-[#082757] text-white border-b border-[#315E8C]/40">
          <div>
            <span className="text-[11px] uppercase font-tech text-[#F9DA14] font-bold tracking-wider block">
              {COMPANY_INFO.name}
            </span>
            <h2
              id="quote-modal-title"
              className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-wide text-white mt-0.5 leading-none"
            >
              REQUEST A WATERPROOFING QUOTE
            </h2>
            <p className="text-xs text-slate-200 mt-1.5 max-w-lg leading-relaxed">
              Tell us about your roofing or waterproofing requirements. Our team will be happy to discuss the right solution for your property.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors cursor-pointer flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9DA14]"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {state.succeeded ? (
            <div role="status" aria-live="polite" className="text-center py-6 space-y-5">
              <div className="w-16 h-16 bg-[#082757]/10 border-2 border-[#082757] rounded-full flex items-center justify-center mx-auto text-[#082757]">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-heading font-bold text-[#082757] uppercase">
                  Quote Request Submitted
                </h3>
                <p className="text-sm text-[#4F575B] max-w-md mx-auto leading-relaxed">
                  Thank you for contacting {COMPANY_INFO.name}. Your enquiry has been submitted successfully. Our team will review your message and get back to you using the contact details provided.
                </p>
                <p className="text-xs text-[#4F575B] max-w-md mx-auto">
                  Service: <strong className="text-[#082757]">{serviceTitle}</strong> • Location:{' '}
                  <strong className="text-[#0E1724]">{formData.propertyLocation.trim()}</strong>
                </p>
              </div>

              {/* Optional Direct Follow-Up Channels */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 rounded-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                >
                  <MessageSquare className="w-4 h-4" />
                  Follow Up on WhatsApp
                </a>
                <a
                  href={generateMailtoUrl()}
                  className="w-full sm:w-auto px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 rounded-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                >
                  <Mail className="w-4 h-4 text-[#F9DA14]" />
                  Email Us Directly
                </a>
              </div>

              <div className="pt-4 border-t border-[#D3DCE5] text-xs text-[#4F575B] space-y-1">
                <p>Or call our office directly ({COMPANY_INFO.operatingHours}):</p>
                <a
                  href={`tel:${primaryPhone.raw}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#082757] hover:underline text-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#315E8C]" />
                  {primaryPhone.number}
                </a>
              </div>

              <div className="pt-2 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={handleSubmitAnother}
                  className="text-xs font-semibold text-[#315E8C] hover:text-[#082757] underline cursor-pointer"
                >
                  Submit Another Request
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="text-xs text-[#4F575B] hover:text-[#0E1724] underline cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Hidden metadata fields for Formspree */}
              <input type="hidden" name="_subject" value="Epifanio Website — Request a Quote" />
              <input type="hidden" name="source" value="Request a Quote Modal" />
              <input type="hidden" name="serviceTitle" value={serviceTitle} />

              {showErrorBanner && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-3.5 bg-red-50 border border-red-200 rounded-sm space-y-2 text-xs text-red-800"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold">
                        {errorMsg ||
                          'We could not submit your quote request right now. Please check your details and try again.'}
                      </p>
                      {!hasTechnicalNetworkError && (
                        <ValidationError errors={state.errors} className="text-red-700" />
                      )}
                    </div>
                  </div>
                  {hasFormspreeError && (
                    <p className="text-[11px] text-red-800 pl-6">
                      You can also reach us directly by calling{' '}
                      <a href={`tel:${primaryPhone.raw}`} className="font-bold underline">
                        {primaryPhone.number}
                      </a>
                      , messaging on{' '}
                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline"
                      >
                        WhatsApp
                      </a>
                      , or emailing{' '}
                      <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold underline">
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              {/* Row 1: Full Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-full-name"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="quote-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Adebayo Ogunleye"
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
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
                    htmlFor="quote-phone"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0816 974 1333"
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  />
                  <ValidationError
                    prefix="Phone Number"
                    field="phone"
                    errors={state.errors}
                    className="text-xs text-red-700 mt-1"
                  />
                </div>
              </div>

              {/* Row 2: Email Address & Service Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@company.com"
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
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
                    htmlFor="quote-service"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.title}
                      </option>
                    ))}
                  </select>
                  <ValidationError
                    prefix="Service"
                    field="service"
                    errors={state.errors}
                    className="text-xs text-red-700 mt-1"
                  />
                </div>
              </div>

              {/* Row 3: Property Location & Roof Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Property Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="quote-location"
                    name="propertyLocation"
                    type="text"
                    required
                    value={formData.propertyLocation}
                    onChange={(e) => setFormData({ ...formData, propertyLocation: e.target.value })}
                    placeholder="e.g. Ojota, Ikeja, Lekki, Lagos"
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  />
                  <ValidationError
                    prefix="Property Location"
                    field="propertyLocation"
                    errors={state.errors}
                    className="text-xs text-red-700 mt-1"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-roof-type"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Roof Type <span className="text-[#4F575B] font-normal normal-case">(optional)</span>
                  </label>
                  <select
                    id="quote-roof-type"
                    name="roofType"
                    value={formData.roofType}
                    onChange={(e) => setFormData({ ...formData, roofType: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  >
                    {ROOF_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Estimated Roof Area & Project Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-area"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Estimated Roof Area <span className="text-[#4F575B] font-normal normal-case">(optional)</span>
                  </label>
                  <input
                    id="quote-area"
                    name="estimatedArea"
                    type="text"
                    value={formData.estimatedArea}
                    onChange={(e) => setFormData({ ...formData, estimatedArea: e.target.value })}
                    placeholder="e.g. 180 sqm or 15m x 12m"
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-timeline"
                    className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                  >
                    Project Timeline <span className="text-[#4F575B] font-normal normal-case">(optional)</span>
                  </label>
                  <select
                    id="quote-timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label
                  htmlFor="quote-description"
                  className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1"
                >
                  Project Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="quote-description"
                  name="projectDescription"
                  rows={3}
                  required
                  value={formData.projectDescription}
                  onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                  placeholder="Describe your roof condition, leak locations, new concrete slab or terrace area, or waterproofing questions..."
                  className="w-full bg-[#F8FAFC] border border-[#D3DCE5] focus:border-[#082757] focus:ring-1 focus:ring-[#082757] text-[#0E1724] text-sm px-3 py-2 rounded-sm outline-none transition-colors"
                />
                <ValidationError
                  prefix="Project Description"
                  field="projectDescription"
                  errors={state.errors}
                  className="text-xs text-red-700 mt-1"
                />
              </div>

              {/* Preferred Contact Method */}
              <div className="pt-1">
                <span className="block text-xs font-tech uppercase tracking-wider text-[#082757] font-bold mb-1.5">
                  Preferred Follow-Up Method
                </span>
                <div className="flex flex-wrap gap-5 text-xs text-[#4F575B]">
                  {(['WhatsApp', 'Phone Call', 'Email'] as const).map((method) => (
                    <label key={method} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method}
                        checked={formData.preferredContact === method}
                        onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                        className="accent-[#082757]"
                      />
                      <span className="font-medium text-[#0E1724]">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-1 text-[11px] text-[#4F575B]">
                Your enquiry will be sent directly to {COMPANY_INFO.shortName}. You can also reach us anytime by phone or WhatsApp on{' '}
                <a href={`tel:${primaryPhone.raw}`} className="text-[#082757] font-semibold hover:underline">
                  {primaryPhone.number}
                </a>
                .
              </div>

              {/* Form Footer Actions */}
              <div className="pt-3 border-t border-[#D3DCE5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  disabled={state.submitting}
                  className="px-4 py-2.5 text-xs font-semibold text-[#4F575B] hover:text-[#082757] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={state.submitting}
                  aria-busy={state.submitting}
                  className="px-6 py-2.5 bg-[#F9DA14] hover:bg-[#E5C70E] disabled:opacity-70 disabled:cursor-not-allowed text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer flex items-center gap-2 rounded-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757]"
                >
                  {state.submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Quote Request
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
  );
}

