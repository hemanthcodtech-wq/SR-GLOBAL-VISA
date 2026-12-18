import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronDown, Menu, X } from 'lucide-react';
import logo from '../../assets/logo.png';
import { COMPANY, NAV_LINKS } from '../../data/company';
import LuxuryButton from '../common/LuxuryButton';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Information Bar */}
      <div className="bg-[#081C35] text-white/85 text-xs border-b border-[#C9A66B]/20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9A66B]" />
              {COMPANY.city}
            </span>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C9A66B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A66B]" />
              {COMPANY.phone}
            </a>
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C9A66B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C9A66B]" />
              {COMPANY.email}
            </a>
          </div>
          <span className="font-serif italic text-[#F3E2BA] font-medium tracking-wide drop-shadow-sm">
            {COMPANY.tagline}
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-[#E5DED2]'
            : 'bg-[#F8F5EE]/95 backdrop-blur-sm border-[#E5DED2]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src={logo}
              alt={COMPANY.name}
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <div className="block">
              <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#081C35]">
                SR Global Visas
              </p>
              <p className="text-[10px] sm:text-[11px] text-[#64748B] tracking-wider uppercase">
                &amp; Immigrations
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 font-display text-sm font-medium tracking-wide transition-colors py-2 ${
                        isActive ? 'text-[#9E7B42]' : 'text-[#081C35] hover:text-[#9E7B42]'
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </NavLink>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full w-56 bg-white border border-[#E5DED2] shadow-xl rounded-sm py-2 z-50"
                      >
                        {item.children.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            end={sub.path === '/services'}
                            className={({ isActive }) =>
                              `block px-5 py-2.5 text-sm font-display transition-colors ${
                                isActive
                                  ? 'bg-[#F8F5EE] text-[#9E7B42] font-semibold'
                                  : 'text-[#081C35] hover:bg-[#F8F5EE] hover:text-[#9E7B42]'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative font-display text-sm font-medium tracking-wide transition-colors py-2 ${
                      isActive ? 'text-[#9E7B42]' : 'text-[#081C35] hover:text-[#9E7B42]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C9A66B]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              )
            )}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:block">
            <LuxuryButton to="/book-consultation" variant="primary" className="px-5 py-2.5 text-xs">
              Book Consultation
            </LuxuryButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-[#081C35] hover:text-[#C9A66B] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-20 z-40 bg-[#081C35] text-white overflow-y-auto px-6 py-8 lg:hidden"
          >
            <div className="flex flex-col space-y-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-b border-white/10 pb-4"
                >
                  <Link
                    to={item.path}
                    className="font-serif text-3xl text-white hover:text-[#C9A66B] transition-colors block"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="mt-3 pl-4 flex flex-col space-y-2">
                      {item.children.slice(1).map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="font-display text-sm text-[#E8D5AF] hover:text-white"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="pt-4">
                <LuxuryButton to="/book-consultation" variant="gold" className="w-full justify-center">
                  Book Consultation
                </LuxuryButton>
              </div>
              <div className="pt-4 text-sm text-slate-300 space-y-2">
                <p>{COMPANY.phone}</p>
                <p>{COMPANY.email}</p>
                <p className="text-xs text-slate-400">{COMPANY.address}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
