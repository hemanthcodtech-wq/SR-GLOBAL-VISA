import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Plane } from 'lucide-react';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY } from '../../data/company';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | {COMPANY.name}</title>
      </Helmet>
      <section className="min-h-[75vh] bg-[#081C35] text-white flex items-center justify-center px-6 py-20 text-center">
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#C9A66B]/40 text-[#C9A66B] mx-auto">
            <Plane className="w-7 h-7" />
          </div>
          <p className="font-serif text-7xl sm:text-8xl text-[#C9A66B] font-semibold">404</p>
          <h1 className="font-serif text-3xl sm:text-4xl">
            Looks Like You&apos;ve Taken a Different Flight.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            The page you are looking for may have moved or is no longer available.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <LuxuryButton to="/" variant="gold">
              Back to Home
            </LuxuryButton>
            <LuxuryButton to="/contact" variant="outlineLight">
              Contact Us
            </LuxuryButton>
          </div>
        </div>
      </section>
    </>
  );
}
