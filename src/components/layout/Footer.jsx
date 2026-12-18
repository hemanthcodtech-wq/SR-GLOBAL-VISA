import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import logo from '../../assets/logo.png';
import { COMPANY } from '../../data/company';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#081C35] text-white relative overflow-hidden border-t border-[#C9A66B]/30 pb-20 lg:pb-0">
      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="inline-block bg-white/95 p-2.5 rounded-sm">
              <img
                src={logo}
                alt={COMPANY.name}
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Personalized guidance for student, visit and work visa journeys, helping individuals explore international opportunities.
            </p>
            <p className="font-serif italic text-[#F3E2BA] font-medium text-xl">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-5 font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-[#C9A66B] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#C9A66B] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#C9A66B] transition-colors">Services</Link></li>
              <li><Link to="/destinations" className="hover:text-[#C9A66B] transition-colors">Destinations</Link></li>
              <li><Link to="/how-it-works" className="hover:text-[#C9A66B] transition-colors">How It Works</Link></li>
              <li><Link to="/gallery" className="hover:text-[#C9A66B] transition-colors">Gallery</Link></li>
              <li><Link to="/faqs" className="hover:text-[#C9A66B] transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-[#C9A66B] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Visa Services */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-5 font-semibold">
              Visa Services
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link to="/services/student-visa" className="hover:text-[#C9A66B] transition-colors">Student Visa</Link></li>
              <li><Link to="/services/visit-visa" className="hover:text-[#C9A66B] transition-colors">Visit Visa</Link></li>
              <li><Link to="/services/work-visa" className="hover:text-[#C9A66B] transition-colors">Work Visa</Link></li>
              <li><Link to="/book-consultation" className="hover:text-[#C9A66B] transition-colors">Book Consultation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-5 font-semibold">
              Contact Information
            </h3>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A66B] flex-shrink-0 mt-1" />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </li>
              <li>
                <a href={COMPANY.phoneHref} className="flex items-center gap-3 hover:text-[#C9A66B] transition-colors">
                  <Phone className="w-4 h-4 text-[#C9A66B] flex-shrink-0" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY.emailHref} className="flex items-center gap-3 hover:text-[#C9A66B] transition-colors">
                  <Mail className="w-4 h-4 text-[#C9A66B] flex-shrink-0" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            Disclaimer: {COMPANY.name} is a private visa and immigration consultancy and is not an official government immigration portal. Visa approval decisions are made solely by the relevant government authorities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-[#C9A66B] transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="hover:text-[#C9A66B] transition-colors">Terms &amp; Conditions</Link>
              <Link to="/disclaimer" className="hover:text-[#C9A66B] transition-colors">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
