import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { VISA_SERVICES } from '../../data/services';
import { COMPANY } from '../../data/company';
import heroVisitImg from '../../assets/images/hero-visit.jpg';

export default function VisitVisaPage() {
  const service = VISA_SERVICES.find((s) => s.id === 'visit-visa');

  const fields = [
    { name: 'fullName', label: 'Full Name', required: true, placeholder: 'Your full name' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
    { name: 'destination', label: 'Destination', required: true, placeholder: 'e.g., Europe, UK, UAE' },
    {
      name: 'purpose',
      label: 'Purpose of Visit',
      type: 'select',
      required: true,
      options: ['Tourism', 'Family Visit', 'Short-Term Visitor'],
    },
    { name: 'travelDate', label: 'Expected Travel Date', type: 'date' },
    { name: 'duration', label: 'Duration of Stay', placeholder: 'e.g., 15 Days' },
    { name: 'message', label: 'Additional Message', type: 'textarea', fullWidth: true, placeholder: 'Share your travel plans...' },
  ];

  return (
    <>
      <Helmet>
        <title>Visit Visa Assistance | {COMPANY.name}</title>
        <meta
          name="description"
          content="Tourist visa, family visit visa, and short-term visitor visa guidance from SR Global Visas & Immigrations in Hyderabad."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroVisitImg}
          alt="Visit Visa Assistance"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Visit Visa"
            title="Explore New Places."
            highlight="Create New Memories."
            dark
            description="Professional guidance for tourism, family visits, and eligible short-term international travel."
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl text-[#081C35]">Visit Visa Assistance</h2>
            <p className="text-[#64748B] leading-relaxed">
              Whether you are planning a holiday or visiting family abroad, we assist with travel documentation, itinerary guidance, and application preparation.
            </p>
            <ul className="space-y-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-[#081C35]">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A66B]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6">
              <h3 className="font-serif text-2xl text-[#081C35] mb-4">General Document Checklist</h3>
              <ul className="space-y-2.5 text-sm text-[#64748B]">
                {service.checklist.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="text-[#C9A66B]">&bull;</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ServiceEnquiryForm
              title="Visit Visa Enquiry"
              ctaLabel="Plan Your International Visit"
              fields={fields}
            />
          </div>
        </div>
      </section>
    </>
  );
}
