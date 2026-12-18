import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../../components/common/SectionHeading';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY } from '../../data/company';
import heroServicesImg from '../../assets/images/hero-services.jpg';

const STEPS = [
  { num: '01', title: 'Book Your Consultation', desc: 'Submit a consultation request online or call our Hyderabad office.' },
  { num: '02', title: 'Discuss Your Requirements', desc: 'Share your education, travel, or career aspirations with our team.' },
  { num: '03', title: 'Understand Relevant Visa Options', desc: 'Review suitable visa categories and official requirements.' },
  { num: '04', title: 'Prepare Your Documentation', desc: 'Organize and verify your supporting documents systematically.' },
  { num: '05', title: 'Receive Application Assistance', desc: 'Get guidance throughout the visa application preparation.' },
  { num: '06', title: 'Appointment and Interview Guidance', desc: 'Prepare for biometrics appointments or visa interviews where applicable.' },
  { num: '07', title: 'Understand the Decision and Next Steps', desc: 'Receive guidance on the outcome and relevant next steps.' },
];

export default function HowItWorksPage() {
  return (
    <>
      <Helmet>
        <title>How It Works | {COMPANY.name}</title>
        <meta name="description" content="Understand our structured 7-step visa consultation and application guidance process." />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroServicesImg}
          alt="Application Journey"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Application Journey"
            title="A Clear Path to"
            highlight="Your Global Journey."
            dark
            description="From your initial consultation to understanding the final decision, we guide you at every step."
          />
        </div>
      </section>

      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white p-7 border border-[#E5DED2] rounded-sm flex flex-col sm:flex-row sm:items-center gap-6"
            >
              <span className="font-serif text-4xl text-[#C9A66B] font-semibold flex-shrink-0">
                {step.num}
              </span>
              <div>
                <h3 className="font-serif text-2xl text-[#081C35]">{step.title}</h3>
                <p className="text-sm text-[#64748B] mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
          <div className="pt-8 text-center">
            <LuxuryButton to="/book-consultation" variant="primary">
              Book Your Consultation
            </LuxuryButton>
          </div>
        </div>
      </section>
    </>
  );
}
