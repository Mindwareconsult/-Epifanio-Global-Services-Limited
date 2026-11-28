import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryPhone = COMPANY_INFO.phones[0];

  const quickMessages = [
    {
      title: 'Bituminous Membrane Installation',
      text: `Hello ${COMPANY_INFO.name}. I would like to enquire about bituminous sheet membrane installation for my roof.`
    },
    {
      title: 'Flat Roof Waterproofing',
      text: `Hello ${COMPANY_INFO.name}. I need a quotation for flat and concrete roof waterproofing.`
    },
    {
      title: 'Roof Leakage and Repairs',
      text: `Hello ${COMPANY_INFO.name}. My roof is leaking and I would like to request roof leak detection and repairs.`
    },
    {
      title: 'General Waterproofing Enquiry',
      text: `Hello ${COMPANY_INFO.name}. I have a general waterproofing enquiry and would like to speak with your team.`
    }
  ];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const buildWhatsAppUrl = (message: string) =>
    `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {/* Expanded Support Drawer */}
      {isOpen && (
        <div
          className="mb-3 w-[calc(100vw-2rem)] sm:w-96 bg-white border border-[#D3DCE5] rounded-md shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Epifanio Customer Support WhatsApp Drawer"
        >
          {/* Header */}
          <div className="bg-[#082757] text-white p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-[#082757] flex-shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-tech font-bold uppercase tracking-wider text-white">
                  EPIFANIO CUSTOMER SUPPORT
                </p>
                <p className="text-[11px] text-[#F9DA14] font-medium">
                  Lagos Roof Waterproofing Team
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9DA14]"
              aria-label="Close WhatsApp support drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3">
            <p className="text-xs text-[#4F575B] leading-relaxed">
              Hello! Welcome to {COMPANY_INFO.shortName}. How can we help you protect your property?
            </p>

            <div className="space-y-2">
              {quickMessages.map((item, idx) => (
                <a
                  key={idx}
                  href={buildWhatsAppUrl(item.text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left p-2.5 rounded-sm bg-[#F8FAFC] hover:bg-[#082757]/5 border border-[#D3DCE5] hover:border-[#315E8C] transition-colors text-xs flex items-center justify-between gap-2 group"
                >
                  <span className="font-semibold text-[#082757] group-hover:text-[#315E8C]">
                    {item.title}
                  </span>
                  <Send className="w-3.5 h-3.5 text-[#082757] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D3DCE5] flex items-center justify-between text-[11px] text-[#4F575B]">
              <span>Direct Call ({COMPANY_INFO.operatingHours}):</span>
              <a
                href={`tel:${primaryPhone.raw}`}
                className="text-[#082757] font-bold hover:underline flex items-center gap-1"
              >
                <PhoneCall className="w-3 h-3 text-[#315E8C]" />
                {primaryPhone.number}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={`Chat with ${COMPANY_INFO.shortName} on WhatsApp`}
        className="flex items-center gap-2 px-3.5 sm:px-4 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] rounded-full shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 border-2 border-[#082757] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#082757] focus-visible:ring-offset-2"
      >
        <MessageSquare className="w-5 h-5 flex-shrink-0" />
        <span className="text-xs font-bold font-tech uppercase tracking-wider hidden sm:inline-block">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
