import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Check } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import LuxuryButton from '../../components/common/LuxuryButton';
import { VISA_SERVICES } from '../../data/services';
import { COMPANY } from '../../data/company';
import heroServicesImg from '../../assets/images/hero-services.jpg';

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services | {COMPANY.name}</title>
        <meta
          name="description"
          content="Explore Student Visa, Visit Visa, and Work Visa consultation services from SR Global Visas & Immigrations in Hyderabad."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroServicesImg}
          alt="Our Visa Services"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="Expert Guidance for"
            highlight="Every Global Journey."
            dark
            description="Personalized consultation and structured documentation assistance for Student Visas, Visit Visas, and Work Visas."
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {VISA_SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-[4/3] object-cover rounded-sm shadow-lg"
                />
              </div>
              <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] font-semibold">
                  {service.title}
                </span>
                <h2 className="font-serif text-4xl text-[#081C35]">{service.heading}</h2>
                <p className="text-[#64748B] leading-relaxed">{service.shortDescription}</p>
                <ul className="space-y-2.5 pt-2">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm text-[#081C35]">
                      <Check className="w-4 h-4 text-[#C9A66B]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex flex-wrap gap-4">
                  <LuxuryButton to={service.path} variant="primary">
                    Learn More
                  </LuxuryButton>
                  <LuxuryButton to="/book-consultation" variant="outline">
                    Book Consultation
                  </LuxuryButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
