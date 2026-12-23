import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import LuxuryButton from '../common/LuxuryButton';
import { submitEnquiry } from '../../utils/submitEnquiry';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  mobile: z.string().min(8, 'Please enter a valid mobile number'),
  email: z.string().email('Please enter a valid email address'),
  destination: z.string().min(2, 'Please enter preferred destination'),
  visaType: z.string().min(1, 'Please select a visa type'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please accept the privacy consent' }),
  }),
});

export default function QuickEnquirySection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      visaType: 'Student Visa',
      consent: false,
    },
  });

  const onSubmit = async (values) => {
    try {
      await submitEnquiry(
        {
          'Full Name': values.fullName,
          'Mobile Number': values.mobile,
          'Email Address': values.email,
          'Preferred Destination': values.destination,
          'Visa Type': values.visaType,
          Source: 'Homepage Quick Visa Enquiry',
        },
        `Quick Visa Enquiry: ${values.visaType} — ${values.fullName}`
      );
      if (typeof window.gtag_report_conversion === 'function') {
        window.gtag_report_conversion();
      }
      toast.success(
        'Thank you! Your enquiry has been received. Our team will contact you shortly.'
      );
      reset();
    } catch {
      toast.error('Unable to send enquiry right now. Please call +91 7702021277.');
    }
  };

  return (
    <section className="relative z-20 -mt-12 lg:-mt-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-sm shadow-2xl border border-[#E5DED2] p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-4 border-b border-[#E5DED2]">
          <div>
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[#C9A66B] font-semibold">
              Quick Visa Enquiry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#081C35] mt-1">
              Where Would You Like to Go?
            </h2>
          </div>
          <p className="text-xs text-[#64748B] mt-2 md:mt-0">
            Personalized consultation for Student, Visit &amp; Work Visas
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Your full name"
                {...register('fullName')}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B] transition-colors"
              />
              {errors.fullName && (
                <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                {...register('mobile')}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B] transition-colors"
              />
              {errors.mobile && (
                <p className="text-xs text-red-600 mt-1">{errors.mobile.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B] transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                Preferred Destination *
              </label>
              <input
                type="text"
                placeholder="e.g., UK, USA, Canada"
                {...register('destination')}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B] transition-colors"
              />
              {errors.destination && (
                <p className="text-xs text-red-600 mt-1">{errors.destination.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                Visa Type *
              </label>
              <select
                {...register('visaType')}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm bg-white focus:outline-none focus:border-[#C9A66B] transition-colors"
              >
                <option value="Student Visa">Student Visa</option>
                <option value="Visit Visa">Visit Visa</option>
                <option value="Work Visa">Work Visa</option>
                <option value="Need Guidance">Need Guidance</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div>
              <label className="inline-flex items-start gap-2.5 text-xs text-[#64748B] cursor-pointer">
                <input
                  type="checkbox"
                  {...register('consent')}
                  className="mt-0.5 accent-[#081C35]"
                />
                <span>
                  I consent to SR Global Visas &amp; Immigrations contacting me regarding my visa enquiry.
                </span>
              </label>
              {errors.consent && (
                <p className="text-xs text-red-600 mt-1">{errors.consent.message}</p>
              )}
            </div>

            <LuxuryButton type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Begin Your Journey'}
            </LuxuryButton>
          </div>
        </form>
      </div>
    </section>
  );
}
