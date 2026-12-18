import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { VISA_SERVICES } from '../../data/services';
import { COMPANY } from '../../data/company';
import heroWorkImg from '../../assets/images/hero-work.jpg';

export default function WorkVisaPage() {
  const service = VISA_SERVICES.find((s) => s.id === 'work-visa');

  const fields = [
    { name: 'fullName', label: 'Full Name', required: true, placeholder: 'Your full name' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
    { name: 'qualification', label: 'Highest Qualification', required: true, placeholder: 'e.g., Masters, Bachelors' },
    { name: 'profession', label: 'Current Profession', required: true, placeholder: 'e.g., Software Engineer' },
    { name: 'experience', label: 'Years of Experience', placeholder: 'e.g., 5 Years' },
    { name: 'destination', label: 'Preferred Destination', required: true, placeholder: 'e.g., Germany, UK, Canada' },
    {
      name: 'jobOffer',
      label: 'Existing Job Offer',
      type: 'select',
      required: true,
      options: ['Yes', 'No'],
    },
    { name: 'message', label: 'Additional Message', type: 'textarea', fullWidth: true, placeholder: 'Share your career goals...' },
  ];

  return (
    <>
      <Helmet>
        <title>Work Visa Consultation | {COMPANY.name}</title>
        <meta
          name="description"
          content="Work visa consultation, eligibility requirement guidance, and documentation assistance from SR Global Visas & Immigrations."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroWorkImg}
          alt="Work Visa Consultation"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Work Visa"
            title="Take Your Career"
            highlight="Beyond Borders."
            dark
            description="Explore overseas career opportunities and understand relevant work visa requirements with professional consultation."
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl text-[#081C35]">Work Visa Assistance</h2>
            <p className="text-[#64748B] leading-relaxed">
              We provide structured consultation and documentation guidance for professionals pursuing international employment. Note: We do not guarantee overseas employment, sponsorship, or visa approval.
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
              title="Work Visa Enquiry"
              ctaLabel="Explore Your Global Career Path"
              fields={fields}
            />
          </div>
        </div>
      </section>
    </>
  );
}
