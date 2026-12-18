import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../../components/common/SectionHeading';
import { COMPANY } from '../../data/company';

function PolicyShell({ title, eyebrow, children }) {
  return (
    <>
      <Helmet>
        <title>{title} | {COMPANY.name}</title>
      </Helmet>
      <section className="bg-[#081C35] text-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading eyebrow={eyebrow} title={title} dark />
        </div>
      </section>
      <section className="py-16 bg-[#F8F5EE]">
        <div className="max-w-4xl mx-auto px-6 bg-white p-8 sm:p-12 border border-[#E5DED2] rounded-sm space-y-6 text-[#64748B] text-sm leading-relaxed">
          {children}
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyShell title="Privacy Policy" eyebrow="Legal">
      <p>
        {COMPANY.name} respects your privacy and is committed to protecting personal information shared through our website and enquiry forms.
      </p>
      <h2 className="font-serif text-2xl text-[#081C35]">Information Collection &amp; Purpose</h2>
      <p>
        We collect contact details (such as name, phone number, email address, and visa preferences) solely to respond to your consultation requests and provide visa guidance.
      </p>
      <h2 className="font-serif text-2xl text-[#081C35]">Data Security &amp; Confidentiality</h2>
      <p>
        Your information is handled confidentially and is not sold to third parties. For privacy inquiries, contact us at {COMPANY.email}.
      </p>
    </PolicyShell>
  );
}

export function TermsPage() {
  return (
    <PolicyShell title="Terms & Conditions" eyebrow="Legal">
      <p>
        By accessing this website, you agree to these Terms &amp; Conditions governing the use of information and consultation services provided by {COMPANY.name}.
      </p>
      <h2 className="font-serif text-2xl text-[#081C35]">Consultancy Scope</h2>
      <p>
        Our services are limited to visa consultation and documentation guidance. Applicants are responsible for the accuracy and authenticity of all information and documents provided.
      </p>
      <h2 className="font-serif text-2xl text-[#081C35]">Applicable Law</h2>
      <p>
        These terms are governed by the laws of India, with jurisdiction in Hyderabad, Telangana.
      </p>
    </PolicyShell>
  );
}

export function DisclaimerPage() {
  return (
    <PolicyShell title="Disclaimer" eyebrow="Important Notice">
      <p>
        {COMPANY.name} is a private visa and immigration consultancy. This website is not an official government immigration portal.
      </p>
      <p>
        Visa approval decisions, processing times, and eligibility rules are determined solely by the relevant government immigration authorities and embassies. Visa approval is not guaranteed.
      </p>
      <p>
        Information on this website is provided for general guidance and may change as immigration policies evolve.
      </p>
    </PolicyShell>
  );
}
