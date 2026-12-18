import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { VISA_SERVICES } from '../../data/services';
import { COMPANY } from '../../data/company';
import studentVisaImg from '../../assets/images/student-visa.jpg';

export default function StudentVisaPage() {
  const service = VISA_SERVICES.find((s) => s.id === 'student-visa');

  const fields = [
    { name: 'fullName', label: 'Full Name', required: true, placeholder: 'Your full name' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, placeholder: '+91 98765 43210' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
    { name: 'qualification', label: 'Highest Qualification', required: true, placeholder: 'e.g., B.Tech, B.Com' },
    { name: 'destination', label: 'Preferred Destination', required: true, placeholder: 'e.g., UK, USA, Canada' },
    { name: 'course', label: 'Preferred Course', placeholder: 'e.g., Masters in Data Science' },
    { name: 'intake', label: 'Expected Intake', placeholder: 'e.g., September 2027' },
    { name: 'message', label: 'Additional Message', type: 'textarea', fullWidth: true, placeholder: 'Share your study abroad goals...' },
  ];

  return (
    <>
      <Helmet>
        <title>Student Visa Guidance | {COMPANY.name}</title>
        <meta
          name="description"
          content="Personalized student visa consultation, documentation assistance, and application guidance in Hyderabad."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={studentVisaImg}
          alt="Student Visa Guidance"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Student Visa"
            title="Your Future Begins with"
            highlight="Global Education."
            dark
            description="Take the next step towards studying abroad with personalized student visa application guidance."
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl text-[#081C35]">Student Visa Assistance</h2>
            <p className="text-[#64748B] leading-relaxed">
              We provide structured guidance for students aspiring to study at international universities and colleges. Requirements vary by destination and visa category.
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
              title="Student Visa Enquiry"
              ctaLabel="Start Your Study Abroad Journey"
              fields={fields}
            />
          </div>
        </div>
      </section>
    </>
  );
}
