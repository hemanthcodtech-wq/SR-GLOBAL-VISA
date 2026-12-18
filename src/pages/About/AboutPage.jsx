import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Sparkles } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY, CORE_VALUES } from '../../data/company';
import heroAboutImg from '../../assets/images/hero-about.jpg';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {COMPANY.name}</title>
        <meta
          name="description"
          content="Learn about SR Global Visas & Immigrations in Hyderabad — 9 years of experience in Student, Visit, and Work Visa consultation."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroAboutImg}
          alt="About SR Global Visas"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="About Us"
            title="Connecting Dreams to"
            highlight="Global Opportunities."
            dark
            description="Professional guidance. Personalized support. A world of possibilities."
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading eyebrow="Our Story" title="9 Years of" highlight="Dedicated Guidance." />
            <p className="text-[#64748B] leading-relaxed">
              SR Global Visas &amp; Immigrations is a Hyderabad-based consultancy focused on helping individuals navigate student, visit and work visa application processes.
            </p>
            <p className="text-[#64748B] leading-relaxed">
              With 9 years of experience, we understand that every international journey begins with a unique aspiration. Our approach focuses on understanding individual requirements and providing clear, structured guidance throughout the application journey.
            </p>
            <p className="text-[#64748B] leading-relaxed">
              We aim to make the process more approachable through professional communication, documentation assistance and customer-focused support.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="SR Global Visas consultation"
              className="w-full rounded-sm shadow-xl aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-[#081C35] text-white">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="p-8 border border-[#C9A66B]/30 rounded-sm bg-[#173B57]/25">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Our Mission
              </span>
              <p className="mt-4 text-slate-200 leading-relaxed">
                To simplify international visa journeys through transparent, personalized and professional guidance, helping individuals pursue their education, travel and career aspirations with greater confidence.
              </p>
            </div>
            <div className="p-8 border border-[#C9A66B]/30 rounded-sm bg-[#173B57]/25">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Our Vision
              </span>
              <p className="mt-4 text-slate-200 leading-relaxed">
                To become a trusted visa and immigration consultancy recognized for professionalism, ethical practices, customer-focused service and meaningful global opportunities.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl text-white mb-6">Our Core Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_VALUES.map((val) => (
                <div key={val.title} className="p-6 border border-white/10 rounded-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#C9A66B]" />
                    <h4 className="font-serif text-2xl">{val.title}</h4>
                  </div>
                  <p className="text-sm text-slate-300">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <SectionHeading
            eyebrow="Begin Today"
            title="Ready to Discuss"
            highlight="Your Plans?"
            align="center"
          />
          <LuxuryButton to="/book-consultation" variant="primary">
            Book Your Consultation
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
