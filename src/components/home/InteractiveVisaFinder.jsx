import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import SectionHeading from '../common/SectionHeading';
import LuxuryButton from '../common/LuxuryButton';
import { DESTINATIONS } from '../../data/destinations';

export default function InteractiveVisaFinder() {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState('');
  const [destination, setDestination] = useState('');
  const [timeline, setTimeline] = useState('');
  const [contact, setContact] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const purposes = ['Study Abroad', 'Travel or Family Visit', 'Work Abroad'];
  const timelines = ['Within 3 Months', 'Within 6 Months', 'Within 12 Months', 'Still Exploring'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contact.name || !contact.phone || !contact.email) {
      toast.error('Please fill in your contact details.');
      return;
    }
    setSubmitted(true);
    toast.success('Consultation recommendation ready! Our team will reach out.');
  };

  const resetFinder = () => {
    setStep(1);
    setPurpose('');
    setDestination('');
    setTimeline('');
    setContact({ name: '', phone: '', email: '' });
    setSubmitted(false);
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-[#E5DED2]">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          eyebrow="Consultation Recommendation"
          title="Find Your"
          highlight="Global Path."
          align="center"
          description="Answer a few quick questions to help us tailor your visa consultation. This tool provides a consultation recommendation, not an official visa eligibility check."
        />

        <div className="mt-12 bg-[#F8F5EE] border border-[#E5DED2] rounded-sm p-6 sm:p-10 shadow-sm">
          {/* Progress */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-semibold transition-colors ${
                    step >= s
                      ? 'bg-[#081C35] text-[#C9A66B]'
                      : 'bg-white text-[#64748B] border border-[#E5DED2]'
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

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-6 space-y-4"
              >
                <span className="font-display text-xs uppercase tracking-widest text-[#C9A66B] font-semibold">
                  Suggested Consultation Category
                </span>
                <h3 className="font-serif text-3xl text-[#081C35]">
                  {purpose === 'Study Abroad'
                    ? 'Student Visa Consultation'
                    : purpose === 'Work Abroad'
                      ? 'Work Visa Consultation'
                      : 'Visit Visa Consultation'}
                </h3>
                <p className="text-sm text-[#64748B] max-w-md mx-auto">
                  Destination: <strong className="text-[#081C35]">{destination}</strong> &bull; Timeline:{' '}
                  <strong className="text-[#081C35]">{timeline}</strong>
                </p>
                <div className="pt-4">
                  <LuxuryButton onClick={resetFinder} variant="outline">
                    Start Over
                  </LuxuryButton>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                {step === 1 && (
                  <div>
                    <h3 className="font-serif text-2xl text-[#081C35] mb-5">
                      What is your purpose?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {purposes.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            setPurpose(p);
                            setStep(2);
                          }}
                          className={`p-5 text-left border rounded-sm transition-all ${
                            purpose === p
                              ? 'border-[#C9A66B] bg-[#081C35] text-white'
                              : 'border-[#E5DED2] bg-white hover:border-[#C9A66B]'
                          }`}
                        >
                          <span className="font-display text-sm font-medium">{p}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="font-serif text-2xl text-[#081C35] mb-5">
                      Which destination interests you?
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {DESTINATIONS.map((d) => (
                        <button
                          key={d.slug}
                          type="button"
                          onClick={() => {
                            setDestination(d.name);
                            setStep(3);
                          }}
                          className={`p-3.5 text-left border rounded-sm transition-all flex items-center gap-2 ${
                            destination === d.name
                              ? 'border-[#C9A66B] bg-[#081C35] text-white'
                              : 'border-[#E5DED2] bg-white hover:border-[#C9A66B]'
                          }`}
                        >
                          <span>{d.flag}</span>
                          <span className="font-display text-xs font-medium">{d.name}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="mt-6 text-xs font-display uppercase tracking-wider text-[#64748B] hover:text-[#081C35]"
                    >
                      &larr; Back
                    </button>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="font-serif text-2xl text-[#081C35] mb-5">
                      When are you planning to travel?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {timelines.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setTimeline(t);
                            setStep(4);
                          }}
                          className={`p-4 text-left border rounded-sm transition-all ${
                            timeline === t
                              ? 'border-[#C9A66B] bg-[#081C35] text-white'
                              : 'border-[#E5DED2] bg-white hover:border-[#C9A66B]'
                          }`}
                        >
                          <span className="font-display text-sm font-medium">{t}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="mt-6 text-xs font-display uppercase tracking-wider text-[#64748B] hover:text-[#081C35]"
                    >
                      &larr; Back
                    </button>
                  </div>
                )}

                {step === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-serif text-2xl text-[#081C35] mb-2">
                      Connect With Our Team
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        className="px-3.5 py-2.5 text-sm bg-white border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
                      />
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        className="px-3.5 py-2.5 text-sm bg-white border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        className="px-3.5 py-2.5 text-sm bg-white border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="text-xs font-display uppercase tracking-wider text-[#64748B] hover:text-[#081C35]"
                      >
                        &larr; Back
                      </button>
                      <LuxuryButton type="submit" variant="primary">
                        Connect With Our Team
                      </LuxuryButton>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
