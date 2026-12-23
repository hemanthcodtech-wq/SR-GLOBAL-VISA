import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import LuxuryButton from '../../components/common/LuxuryButton';
import { COMPANY } from '../../data/company';
import { submitEnquiry } from '../../utils/submitEnquiry';

export default function BookConsultationPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);
  const [data, setData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    visaType: 'Student Visa',
    destination: '',
    purpose: '',
    timeline: 'Within 6 Months',
    preferredDate: '',
    preferredTime: '',
    mode: 'Office Visit',
    message: '',
  });

  const update = (k, v) => setData((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consent) {
      toast.error('Please accept the privacy consent.');
      return;
    }
    setLoading(true);
    try {
      await submitEnquiry(
        {
          'Full Name': data.fullName,
          'Mobile Number': data.mobile,
          'Email Address': data.email,
          City: data.city,
          'Visa Type': data.visaType,
          'Preferred Destination': data.destination,
          Purpose: data.purpose,
          Timeline: data.timeline,
          'Preferred Date': data.preferredDate,
          'Preferred Time': data.preferredTime,
          Mode: data.mode,
          Message: data.message,
          Source: 'Book Consultation Page',
        },
        `Consultation Request: ${data.visaType} — ${data.fullName}`
      );
      setSubmitted(true);
      if (typeof window.gtag_report_conversion === 'function') {
        window.gtag_report_conversion();
      }
      toast.success('Consultation request submitted!');
    } catch {
      toast.error('Unable to submit request right now. Please call +91 7702021277.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Book Consultation | {COMPANY.name}</title>
        <meta
          name="description"
          content="Book a personalized visa consultation with SR Global Visas & Immigrations in Hyderabad."
        />
      </Helmet>

      <section className="min-h-[85vh] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual */}
        <div className="lg:col-span-5 relative bg-[#081C35] text-white p-10 lg:p-14 flex flex-col justify-between overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80"
            alt="Global travel"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="relative z-10 space-y-4">
            <span className="font-display text-xs uppercase tracking-[0.25em] text-[#C9A66B]">
              Personalized Consultation
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl leading-tight">
              {COMPANY.tagline}
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Request a one-on-one consultation with our Hyderabad team for Student, Visit, or Work Visa guidance.
            </p>
          </div>
          <div className="relative z-10 pt-10 text-xs text-slate-300 space-y-1">
            <p className="text-[#C9A66B] font-semibold">{COMPANY.name}</p>
            <p>{COMPANY.phone}</p>
            <p>{COMPANY.email}</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 bg-[#F8F5EE] p-6 sm:p-12 lg:p-16 flex items-center">
          <div className="w-full max-w-2xl mx-auto bg-white border border-[#E5DED2] rounded-sm p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#C9A66B] mx-auto" />
                <h2 className="font-serif text-3xl text-[#081C35]">Request Received</h2>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-md mx-auto">
                  Thank you for contacting SR Global Visas &amp; Immigrations. Your consultation request has been received. Our team will contact you regarding the next steps.
                </p>
                <div className="pt-4">
                  <LuxuryButton to="/" variant="primary">
                    Return Home
                  </LuxuryButton>
                </div>
              </div>
            ) : (
              <>
                {/* Step Indicator */}
                <div className="flex items-center justify-between mb-8">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center flex-1 last:flex-none">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-semibold ${
                          step >= s
                            ? 'bg-[#081C35] text-[#C9A66B]'
                            : 'bg-[#F8F5EE] text-[#64748B] border border-[#E5DED2]'
                        }`}
                      >
                        0{s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`flex-1 h-[1px] mx-2 ${
                            step > s ? 'bg-[#C9A66B]' : 'bg-[#E5DED2]'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="s1"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h2 className="font-serif text-2xl text-[#081C35]">
                          Step 1 — Personal Information
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Full Name *"
                            value={data.fullName}
                            onChange={(e) => update('fullName', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Mobile Number *"
                            value={data.mobile}
                            onChange={(e) => update('mobile', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Email Address *"
                            value={data.email}
                            onChange={(e) => update('email', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <input
                            type="text"
                            placeholder="Current City"
                            value={data.city}
                            onChange={(e) => update('city', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                        </div>
                        <div className="pt-4 flex justify-end">
                          <LuxuryButton onClick={() => setStep(2)} variant="primary">
                            Next Step
                          </LuxuryButton>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="s2"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h2 className="font-serif text-2xl text-[#081C35]">
                          Step 2 — Visa Requirements
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <select
                            value={data.visaType}
                            onChange={(e) => update('visaType', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm bg-white"
                          >
                            <option value="Student Visa">Student Visa</option>
                            <option value="Visit Visa">Visit Visa</option>
                            <option value="Work Visa">Work Visa</option>
                            <option value="Need Guidance">Need Guidance</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Preferred Destination"
                            value={data.destination}
                            onChange={(e) => update('destination', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <input
                            type="text"
                            placeholder="Purpose of Travel"
                            value={data.purpose}
                            onChange={(e) => update('purpose', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <select
                            value={data.timeline}
                            onChange={(e) => update('timeline', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm bg-white"
                          >
                            <option value="Within 3 Months">Within 3 Months</option>
                            <option value="Within 6 Months">Within 6 Months</option>
                            <option value="Within 12 Months">Within 12 Months</option>
                            <option value="Still Exploring">Still Exploring</option>
                          </select>
                        </div>
                        <div className="pt-4 flex justify-between">
                          <LuxuryButton onClick={() => setStep(1)} variant="outline" icon={false}>
                            Previous
                          </LuxuryButton>
                          <LuxuryButton onClick={() => setStep(3)} variant="primary">
                            Next Step
                          </LuxuryButton>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="s3"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h2 className="font-serif text-2xl text-[#081C35]">
                          Step 3 — Consultation Preferences
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="date"
                            value={data.preferredDate}
                            onChange={(e) => update('preferredDate', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <input
                            type="time"
                            value={data.preferredTime}
                            onChange={(e) => update('preferredTime', e.target.value)}
                            className="px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                          <select
                            value={data.mode}
                            onChange={(e) => update('mode', e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm bg-white"
                          >
                            <option value="Office Visit">Office Visit (Banjara Hills, Hyderabad)</option>
                            <option value="Phone Consultation">Phone Consultation</option>
                          </select>
                          <textarea
                            rows={3}
                            placeholder="Additional Message"
                            value={data.message}
                            onChange={(e) => update('message', e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm"
                          />
                        </div>
                        <div className="pt-4 flex justify-between">
                          <LuxuryButton onClick={() => setStep(2)} variant="outline" icon={false}>
                            Previous
                          </LuxuryButton>
                          <LuxuryButton onClick={() => setStep(4)} variant="primary">
                            Review
                          </LuxuryButton>
                        </div>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div
                        key="s4"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h2 className="font-serif text-2xl text-[#081C35]">
                          Step 4 — Review &amp; Submit
                        </h2>
                        <div className="bg-[#F8F5EE] p-4 rounded-sm text-sm space-y-1.5 text-[#081C35]">
                          <p><strong>Name:</strong> {data.fullName || '—'}</p>
                          <p><strong>Mobile:</strong> {data.mobile || '—'}</p>
                          <p><strong>Email:</strong> {data.email || '—'}</p>
                          <p><strong>Visa Type:</strong> {data.visaType}</p>
                          <p><strong>Destination:</strong> {data.destination || '—'}</p>
                          <p><strong>Mode:</strong> {data.mode}</p>
                        </div>
                        <label className="inline-flex items-start gap-2.5 text-xs text-[#64748B] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-0.5 accent-[#081C35]"
                          />
                          <span>
                            I consent to SR Global Visas &amp; Immigrations contacting me regarding this consultation request.
                          </span>
                        </label>
                        <div className="pt-4 flex justify-between">
                          <LuxuryButton onClick={() => setStep(3)} variant="outline" icon={false}>
                            Previous
                          </LuxuryButton>
                          <LuxuryButton type="submit" variant="gold" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit Consultation Request'}
                          </LuxuryButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
