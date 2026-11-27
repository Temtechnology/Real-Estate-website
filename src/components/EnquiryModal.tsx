import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../data/mockListings';

interface EnquiryModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  initialSubject = 'General Property Enquiry',
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(initialSubject);
    setSubmitted(false);
    setError(null);
  }, [initialSubject, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const whatsappHref = buildWhatsAppLink(
    `Hello Pheel Ok Homes & Properties, my name is ${name || 'a prospective client'}. Interest: ${interest}. ${message}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07111E]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5E0D7] rounded-sm max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E5E0D7] flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#87683A] uppercase tracking-wider">
              Pheel Ok Homes &amp; Properties
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display text-2xl font-semibold text-[#0B192C]"
            >
              Speak to an Agent
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#4B5563] hover:text-[#0B192C] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2
                className="w-11 h-11 text-[#87683A] mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl font-semibold text-[#0B192C]">
                Enquiry Preview Prepared
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Thank you, {name}. Because this website is a front-end concept demonstration without a live backend, no message was transmitted to a server. You can continue directly via WhatsApp below or return to browsing.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-5 py-3 rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border border-[#DDD7CC] hover:border-[#0B192C] text-[#0B192C] text-sm font-medium px-5 py-3 rounded-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <p className="text-xs text-[#4B5563] bg-[#F3F0EA] border border-[#E5E0D7] px-3.5 py-2.5 rounded-sm">
                Front-end concept demonstration form — share your Lagos property brief or connect directly on WhatsApp.
              </p>

              {error && (
                <div
                  role="alert"
                  className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-sm"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-medium text-[#374151] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-interest"
                  className="block text-xs font-medium text-[#374151] mb-1.5"
                >
                  Area of Interest
                </label>
                <input
                  id="enquiry-interest"
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-medium text-[#374151] mb-1.5"
                >
                  Preferred Location &amp; Requirements
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred Lagos neighbourhood, budget range, or move-in timeline..."
                  className="w-full p-3.5 bg-[#FAF9F6] border border-[#DDD7CC] rounded-sm text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#0B192C] hover:bg-[#132844] text-white text-sm font-medium px-5 py-3 rounded-sm transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#DDD7CC] hover:border-[#0B192C] text-[#0B192C] text-sm font-medium px-5 py-3 rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#87683A]" aria-hidden="true" />
                  <span>WhatsApp Instead</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
