import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY } from '../../data/company';
import heroContactImg from '../../assets/images/hero-contact.jpg';

export default function ContactPage() {
  const fields = [
    { name: 'fullName', label: 'Full Name', required: true, placeholder: 'Your full name' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
    {
      name: 'visaType',
      label: 'Visa Type',
      type: 'select',
      required: true,
      options: ['Student Visa', 'Visit Visa', 'Work Visa', 'General Enquiry'],
    },
    { name: 'destination', label: 'Preferred Destination', placeholder: 'e.g., UK, USA, Canada' },
    { name: 'subject', label: 'Subject', placeholder: 'How can we help?' },
    { name: 'message', label: 'Message', type: 'textarea', required: true, fullWidth: true, placeholder: 'Write your message...' },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | {COMPANY.name}</title>
        <meta
          name="description"
          content="Contact SR Global Visas & Immigrations in Banjara Hills, Hyderabad. Call +91 7702021277 or email srglobalvisas@gmail.com."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroContactImg}
          alt="SR Global Visas Reception Lounge"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Contact Us"
            title="Great Journeys Begin with"
            highlight="a Conversation."
            dark
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl text-[#081C35]">{COMPANY.name}</h2>
            <div className="space-y-4 text-sm text-[#64748B]">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A66B] flex-shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C9A66B] flex-shrink-0" />
                <a href={COMPANY.phoneHref} className="hover:text-[#081C35] font-medium">
                  {COMPANY.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C9A66B] flex-shrink-0" />
                <a href={COMPANY.emailHref} className="hover:text-[#081C35] font-medium">
                  {COMPANY.email}
                </a>
              </p>
            </div>
            <div className="pt-2">
              <LuxuryButton href={COMPANY.mapsUrl} variant="outline">
                Get Directions
              </LuxuryButton>
            </div>
            <div className="h-64 w-full rounded-sm overflow-hidden border border-[#E5DED2]">
              <iframe
                title="SR Global Visas Office Map"
                src={COMPANY.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ServiceEnquiryForm
              title="Send Your Enquiry"
              ctaLabel="Send Your Enquiry"
              fields={fields}
            />
          </div>
        </div>
      </section>
    </>
  );
}
