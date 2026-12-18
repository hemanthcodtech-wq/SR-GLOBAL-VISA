import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Phone, Calendar, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../data/company';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    COMPANY.whatsappMessage
  )}`;

  return (
    <>
      {/* Desktop Floating Actions */}
      <div className="hidden lg:flex fixed bottom-8 right-8 z-40 flex-col gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="Scroll to top"
            className="w-12 h-12 rounded-full bg-[#081C35] text-[#C9A66B] border border-[#C9A66B]/40 shadow-lg flex items-center justify-center hover:bg-[#C9A66B] hover:text-[#081C35] transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#081C35] text-[#C9A66B] border border-[#C9A66B]/40 shadow-lg flex items-center justify-center hover:bg-[#C9A66B] hover:text-[#081C35] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#081C35] border-t border-[#C9A66B]/30 px-3 py-2.5 grid grid-cols-3 gap-2">
        <a
          href={COMPANY.phoneHref}
          className="flex flex-col items-center justify-center gap-1 text-white text-[11px] font-display py-1"
        >
          <Phone className="w-4 h-4 text-[#C9A66B]" />
          <span>Call Now</span>
        </a>
        <Link
          to="/book-consultation"
          className="flex flex-col items-center justify-center gap-1 bg-[#C9A66B] text-[#081C35] rounded-sm text-[11px] font-display font-semibold py-1.5"
        >
          <Calendar className="w-4 h-4" />
          <span>Book</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-white text-[11px] font-display py-1"
        >
          <MessageCircle className="w-4 h-4 text-[#C9A66B]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
