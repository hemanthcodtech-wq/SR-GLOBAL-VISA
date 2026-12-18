import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import { DESTINATIONS, REGIONS } from '../../data/destinations';
import { COMPANY } from '../../data/company';
import heroDestImg from '../../assets/images/hero-destinations.jpg';

export default function DestinationsPage() {
  const [region, setRegion] = useState('All Destinations');
  const [visaFilter, setVisaFilter] = useState('All');

  const filtered = DESTINATIONS.filter((d) => {
    const matchRegion = region === 'All Destinations' || d.region === region;
    const matchVisa = visaFilter === 'All' || d.services.includes(visaFilter);
    return matchRegion && matchVisa;
  });

  return (
    <>
      <Helmet>
        <title>Global Destinations | {COMPANY.name}</title>
        <meta
          name="description"
          content="Explore international destinations for Student, Visit, and Work Visas with SR Global Visas & Immigrations."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroDestImg}
          alt="Global Destinations"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Global Destinations"
            title="The World Is"
            highlight="Waiting for You."
            dark
            description="Discover international education, travel, and career destinations with personalized visa consultation."
          />
        </div>
      </section>

      <section className="py-16 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-10 border-b border-[#E5DED2]">
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`px-4 py-2 text-xs font-display uppercase tracking-wider rounded-sm border transition-colors ${
                    region === r
                      ? 'bg-[#081C35] text-white border-[#081C35]'
                      : 'bg-white text-[#081C35] border-[#E5DED2] hover:border-[#C9A66B]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Student Visa', 'Visit Visa', 'Work Visa'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVisaFilter(v)}
                  className={`px-3.5 py-2 text-xs font-display rounded-sm border transition-colors ${
                    visaFilter === v
                      ? 'bg-[#C9A66B] text-[#081C35] border-[#C9A66B] font-semibold'
                      : 'bg-white text-[#64748B] border-[#E5DED2] hover:border-[#C9A66B]'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                data-cursor="Explore"
                className="group relative overflow-hidden rounded-sm shadow-md aspect-[4/5] block"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C35] via-[#081C35]/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{dest.flag}</span>
                    <span className="font-display text-xs uppercase tracking-widest text-[#C9A66B]">
                      {dest.region}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl mb-2">{dest.name}</h3>
                  <p className="text-xs text-slate-300 mb-4">{dest.services.join(' • ')}</p>
                  <span className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#C9A66B]">
                    Explore Destination <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
