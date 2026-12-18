import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import FAQAccordion from '../../components/common/FAQAccordion';
import LuxuryButton from '../../components/common/LuxuryButton';
import { FAQS } from '../../data/faqs';
import { COMPANY } from '../../data/company';

export default function FAQsPage() {
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | {COMPANY.name}</title>
      </Helmet>

      <section className="bg-[#081C35] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="FAQs"
            title="Clarity Before"
            highlight="Your Journey."
            dark
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div className="relative">
            <Search className="w-5 h-5 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
            />
          </div>

          <FAQAccordion items={filtered} />

          <div className="text-center pt-6">
            <LuxuryButton to="/book-consultation" variant="primary">
              Still Have Questions? Book Consultation
            </LuxuryButton>
          </div>
        </div>
      </section>
    </>
  );
}
