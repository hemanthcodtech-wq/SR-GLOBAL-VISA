import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../../components/common/SectionHeading';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY } from '../../data/company';

export default function TestimonialsPage() {
  return (
    <>
      <Helmet>
        <title>Client Experiences | {COMPANY.name}</title>
      </Helmet>
      <section className="bg-[#081C35] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Client Experiences"
            title="Real Journeys."
            highlight="Meaningful Experiences."
            dark
          />
        </div>
      </section>
      <section className="py-24 bg-[#F8F5EE] text-center px-6">
        <div className="max-w-xl mx-auto space-y-5">
          <p className="font-serif text-2xl text-[#081C35]">
            Verified client stories will be published here soon.
          </p>
          <LuxuryButton to="/book-consultation" variant="primary">
            Book Your Consultation
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
