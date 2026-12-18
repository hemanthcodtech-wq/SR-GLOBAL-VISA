import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';
import { COMPANY } from '../../data/company';
import LuxuryButton from '../../components/common/LuxuryButton';

export default function CountryDetailsPage() {
  const { country } = useParams();
  const dest = DESTINATIONS.find((d) => d.slug === country);

  if (!dest) {
    return (
      <div className="py-28 text-center px-6">
        <h1 className="font-serif text-4xl text-[#081C35] mb-4">Destination Not Found</h1>
        <LuxuryButton to="/destinations" variant="primary">
          Back to Destinations
        </LuxuryButton>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{dest.name} Visa Guidance | {COMPANY.name}</title>
        <meta name="description" content={dest.summary} />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-[#081C35] text-white py-24 lg:py-32 overflow-hidden">
        <img
          src={dest.image}
          alt={dest.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-widest text-[#C9A66B] mb-6 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Destinations
          </Link>
          <div className="flex items-center gap-4 mb-3">
            <span className="text-4xl">{dest.flag}</span>
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
              {dest.region}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl">{dest.name}</h1>
          <p className="mt-4 text-slate-200 max-w-2xl text-lg">{dest.summary}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 border border-[#E5DED2] rounded-sm">
            <h2 className="font-serif text-2xl text-[#081C35] mb-3">Education Opportunities</h2>
            <p className="text-sm text-[#64748B] leading-relaxed">{dest.educationOverview}</p>
          </div>
          <div className="bg-white p-8 border border-[#E5DED2] rounded-sm">
            <h2 className="font-serif text-2xl text-[#081C35] mb-3">Travel Opportunities</h2>
            <p className="text-sm text-[#64748B] leading-relaxed">{dest.travelOverview}</p>
          </div>
          <div className="bg-white p-8 border border-[#E5DED2] rounded-sm">
            <h2 className="font-serif text-2xl text-[#081C35] mb-3">Work Visa Guidance</h2>
            <p className="text-sm text-[#64748B] leading-relaxed">{dest.workOverview}</p>
          </div>
        </div>

        {/* Official Reference */}
        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="bg-white p-6 sm:p-8 border border-[#C9A66B]/40 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-xs uppercase tracking-widest text-[#C9A66B] font-semibold">
                Official Government Immigration Source
              </p>
              <p className="font-serif text-xl text-[#081C35] mt-1">{dest.officialSourceName}</p>
              <p className="text-xs text-[#64748B] mt-1">Last reviewed: {dest.lastReviewed}</p>
            </div>
            <a
              href={dest.officialSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-wider text-[#081C35] border border-[#081C35] px-5 py-3 rounded-sm hover:bg-[#081C35] hover:text-white transition-colors"
            >
              Visit Official Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12 text-center">
          <LuxuryButton to="/book-consultation" variant="primary">
            Book Consultation for {dest.name}
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
