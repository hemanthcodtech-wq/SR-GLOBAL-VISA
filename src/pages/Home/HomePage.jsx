import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import {
  Award,
  UserCheck,
  FileCheck2,
  Headphones,
  ArrowRight,
  ShieldCheck,
  Eye,
  Compass,
  Briefcase,
  Lock,
  Sparkles,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import HeroSection from '../../components/home/HeroSection';
import QuickEnquirySection from '../../components/home/QuickEnquirySection';
import InteractiveVisaFinder from '../../components/home/InteractiveVisaFinder';
import GallerySection from '../../components/home/GallerySection';
import SectionHeading from '../../components/common/SectionHeading';
import LuxuryButton from '../../components/common/LuxuryButton';
import FAQAccordion from '../../components/common/FAQAccordion';
import { COMPANY, CORE_VALUES } from '../../data/company';
import { VISA_SERVICES } from '../../data/services';
import { DESTINATIONS } from '../../data/destinations';
import { FAQS } from '../../data/faqs';

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Initial Consultation',
    desc: 'Understand your education, travel or career aspirations.',
  },
  {
    num: '02',
    title: 'Requirement Assessment',
    desc: 'Discuss relevant visa categories and requirements.',
  },
  {
    num: '03',
    title: 'Documentation',
    desc: 'Prepare and organize the necessary supporting documents.',
  },
  {
    num: '04',
    title: 'Application Assistance',
    desc: 'Receive guidance throughout the relevant application process.',
  },
  {
    num: '05',
    title: 'Appointment and Interview Guidance',
    desc: 'Prepare for applicable appointments or interviews.',
  },
  {
    num: '06',
    title: 'Decision and Next Steps',
    desc: 'Understand the outcome and relevant next steps.',
  },
];

export default function HomePage() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: COMPANY.website,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C/O WORKAFELLA, 6-3-252/2, ERRAM MANZIL, BANJARA HILLS MAIN ROAD',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500004',
      addressCountry: 'IN',
    },
    description:
      'Visa and immigration consultancy in Banjara Hills, Hyderabad with 9 years of experience in Student Visas, Visit Visas, and Work Visas.',
  };

  return (
    <>
      <SEO
        path="/"
        description="SR Global Visas & Immigrations offers 9 years of experience in personalized Student Visa, Visit Visa, and Work Visa consultation in Banjara Hills, Hyderabad."
        schema={localBusinessSchema}
      />

      {/* SECTION 01 — HERO EXPERIENCE */}
      <HeroSection />

      {/* SECTION 02 — QUICK VISA ENQUIRY */}
      <QuickEnquirySection />

      {/* SECTION 03 — TRUST AND EXPERIENCE */}
      <section className="py-16 bg-[#F8F5EE] border-b border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-[#C9A66B]/30">
            <div className="flex items-center gap-4 lg:pl-0">
              <Award className="w-8 h-8 text-[#C9A66B] flex-shrink-0" />
              <div>
                <p className="font-serif text-2xl text-[#081C35] font-semibold">
                  {COMPANY.experienceYears} Years of Experience
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Visa &amp; Immigration Guidance</p>
              </div>
            </div>
            <div className="flex items-center gap-4 lg:pl-8">
              <UserCheck className="w-8 h-8 text-[#C9A66B] flex-shrink-0" />
              <div>
                <p className="font-serif text-2xl text-[#081C35] font-semibold">
                  Personalized Guidance
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Tailored to Your Goals</p>
              </div>
            </div>
            <div className="flex items-center gap-4 lg:pl-8">
              <FileCheck2 className="w-8 h-8 text-[#C9A66B] flex-shrink-0" />
              <div>
                <p className="font-serif text-2xl text-[#081C35] font-semibold">
                  Documentation Assistance
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Structured Preparation</p>
              </div>
            </div>
            <div className="flex items-center gap-4 lg:pl-8">
              <Headphones className="w-8 h-8 text-[#C9A66B] flex-shrink-0" />
              <div>
                <p className="font-serif text-2xl text-[#081C35] font-semibold">
                  Customer-Focused Support
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Dedicated Communication</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — ABOUT SR GLOBAL VISAS */}
      <section className="py-20 lg:py-28 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative z-10 overflow-hidden rounded-sm shadow-xl aspect-[4/5] max-w-md">
                <img
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80"
                  alt="Personalized visa consultation at SR Global Visas"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-8 right-4 lg:right-0 w-56 aspect-[4/3] overflow-hidden rounded-sm shadow-2xl border-4 border-[#F8F5EE] z-20">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
                  alt="International career and travel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-6 sm:mt-0 sm:absolute top-8 right-0 lg:-right-4 bg-[#081C35] text-white px-6 py-5 rounded-sm shadow-xl border border-[#C9A66B]/40 z-20 max-w-[200px]">
                <p className="font-serif text-3xl text-[#C9A66B] font-semibold">
                  {COMPANY.experienceYears} Years
                </p>
                <p className="font-display text-xs uppercase tracking-wider text-slate-300 mt-1">
                  Of Experience
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Connecting Dreams to"
                highlight="Global Opportunities."
              />
              <p className="text-[#64748B] leading-relaxed">
                SR Global Visas &amp; Immigrations is a Hyderabad-based consultancy dedicated to helping individuals explore international education, travel and career opportunities.
              </p>
              <p className="text-[#64748B] leading-relaxed">
                With 9 years of experience, we aim to simplify the visa application journey through personalized consultations, clear documentation guidance and professional support.
              </p>
              <p className="text-[#64748B] leading-relaxed">
                Whether you are planning to study abroad, explore new destinations or pursue overseas employment opportunities, we are here to guide you through the relevant application process.
              </p>
              <div className="pt-2">
                <LuxuryButton to="/about" variant="primary">
                  Discover Our Story
                </LuxuryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR VISA SERVICES */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Three Pathways."
            highlight="Endless Possibilities."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {VISA_SERVICES.map((service, idx) => (
              <Link
                key={service.id}
                to={service.path}
                data-cursor="View"
                className={`group relative overflow-hidden rounded-sm shadow-lg block aspect-[3/4] ${
                  idx === 1 ? 'lg:translate-y-6' : ''
                }`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C35] via-[#081C35]/55 to-transparent" />
                <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
                  <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-2">
                    {service.title}
                  </span>
                  <h3 className="font-serif text-3xl leading-tight mb-3">
                    {service.heading}
                  </h3>
                  <p className="text-sm text-slate-200 line-clamp-3 mb-5">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#C9A66B] group-hover:translate-x-1 transition-transform">
                    Explore {service.title} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — GLOBAL DESTINATIONS */}
      <section className="py-20 lg:py-28 bg-[#081C35] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Explore The World"
              title="One World."
              highlight="Unlimited Possibilities."
              dark
            />
            <LuxuryButton to="/destinations" variant="outlineLight">
              View All Destinations
            </LuxuryButton>
          </div>

          <div
            data-cursor="Drag"
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
          >
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                data-cursor="Explore"
                className="group relative flex-shrink-0 w-72 sm:w-80 aspect-[3/4] rounded-sm overflow-hidden border border-[#C9A66B]/30 snap-start"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C35] via-[#081C35]/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-2 text-2xl mb-1">
                    <span>{dest.flag}</span>
                    <span className="font-display text-xs uppercase tracking-widest text-[#C9A66B]">
                      {dest.region}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-white mb-2">{dest.name}</h3>
                  <p className="text-xs text-slate-300 mb-4">
                    {dest.services.join(' • ')}
                  </p>
                  <span className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#C9A66B]">
                    Explore Destination <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="The SR Global Difference"
            title="Your Ambitions."
            highlight="Our Commitment."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: '9 Years of Experience',
                desc: 'Experience in visa consultation and application guidance.',
              },
              {
                icon: Compass,
                title: 'Personalized Guidance',
                desc: 'Consultation tailored to individual goals and requirements.',
              },
              {
                icon: Eye,
                title: 'Transparent Communication',
                desc: 'Clear information about application processes and documentation.',
              },
              {
                icon: FileCheck2,
                title: 'Documentation Assistance',
                desc: 'Structured support in preparing relevant documents.',
              },
              {
                icon: Briefcase,
                title: 'Professional Approach',
                desc: 'Practical and customer-focused visa application guidance.',
              },
              {
                icon: Headphones,
                title: 'Dedicated Customer Support',
                desc: 'Communication and assistance throughout the agreed service process.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-sm border border-[#E5DED2] hover:border-[#C9A66B] transition-colors shadow-sm"
                >
                  <Icon className="w-8 h-8 text-[#C9A66B] mb-5" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl text-[#081C35] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08 — HOW IT WORKS */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Your Global Journey"
            title="From Your First Step to"
            highlight="Your Next Destination."
            align="center"
            description="A clear, structured consultation process. Visa decisions are made solely by the relevant immigration authorities."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {JOURNEY_STEPS.map((s) => (
              <div
                key={s.num}
                className="relative p-7 bg-[#F8F5EE] border border-[#E5DED2] rounded-sm"
              >
                <span className="font-serif text-4xl text-[#C9A66B] font-semibold">
                  {s.num}
                </span>
                <h3 className="font-serif text-2xl text-[#081C35] mt-3 mb-2">{s.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — INTERACTIVE VISA FINDER */}
      <InteractiveVisaFinder />

      {/* SECTION 10 — MISSION, VISION AND VALUES */}
      <section className="py-20 lg:py-28 bg-[#081C35] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-14 border-b border-white/10">
            <div>
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Our Mission
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl mt-3 mb-4">
                Simplifying International Visa Journeys
              </h3>
              <p className="text-slate-300 leading-relaxed">
                To simplify international visa journeys through transparent, personalized and professional guidance, helping individuals pursue their education, travel and career aspirations with greater confidence.
              </p>
            </div>
            <div>
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Our Vision
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl mt-3 mb-4">
                Trusted Global Guidance
              </h3>
              <p className="text-slate-300 leading-relaxed">
                To become a trusted visa and immigration consultancy recognized for professionalism, ethical practices, customer-focused service and meaningful global opportunities.
              </p>
            </div>
          </div>

          <div className="pt-14">
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] block mb-6">
              Our Core Values
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="p-6 border border-[#C9A66B]/25 rounded-sm bg-[#173B57]/30"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <Sparkles className="w-4 h-4 text-[#C9A66B]" />
                    <h4 className="font-serif text-2xl text-white">{val.title}</h4>
                  </div>
                  <p className="text-sm text-slate-300">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <GallerySection />

      {/* SECTION 12 — FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 lg:py-28 bg-[#F8F5EE]">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clarity Before"
            highlight="Your Journey."
            align="center"
            description="Visa requirements, processing times and decisions depend on the relevant immigration authorities."
          />
          <div className="mt-12">
            <FAQAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CINEMATIC CTA */}
      <section className="relative py-24 lg:py-32 bg-[#081C35] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"
          alt="Global travel horizon"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <p className="font-serif italic text-[#F3E2BA] font-medium text-2xl sm:text-3xl drop-shadow-sm">
            {COMPANY.tagline}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Your Next Chapter <span className="italic text-[#C9A66B]">Starts Here.</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
            Whether your dream is to study abroad, explore new destinations or pursue international career opportunities, take the first step with SR Global Visas &amp; Immigrations.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <LuxuryButton to="/book-consultation" variant="gold">
              Book Your Consultation
            </LuxuryButton>
            <LuxuryButton href={COMPANY.phoneHref} variant="outlineLight">
              Call {COMPANY.phone}
            </LuxuryButton>
          </div>
        </div>
      </section>

      {/* SECTION 14 — CONTACT PREVIEW */}
      <section className="py-20 bg-white border-t border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <SectionHeading
                eyebrow="Visit Our Hyderabad Office"
                title="Speak With"
                highlight="Our Team."
              />
              <div className="space-y-3 text-sm text-[#64748B]">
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
              <div className="pt-2 flex flex-wrap gap-4">
                <LuxuryButton to="/book-consultation" variant="primary">
                  Book Consultation
                </LuxuryButton>
                <LuxuryButton href={COMPANY.mapsUrl} variant="outline">
                  Get Directions
                </LuxuryButton>
              </div>
            </div>

            <div className="h-80 w-full rounded-sm overflow-hidden border border-[#E5DED2] shadow-sm">
              <iframe
                title="SR Global Visas Hyderabad Office Location"
                src={COMPANY.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
