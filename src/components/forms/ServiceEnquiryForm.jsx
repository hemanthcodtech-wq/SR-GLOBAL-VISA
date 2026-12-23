import React, { useState } from 'react';
import toast from 'react-hot-toast';
import LuxuryButton from '../common/LuxuryButton';
import { submitEnquiry } from '../../utils/submitEnquiry';

export default function ServiceEnquiryForm({
  title,
  ctaLabel,
  fields = [],
}) {
  const [formData, setFormData] = useState({});
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consent) {
      toast.error('Please accept the privacy consent to proceed.');
      return;
    }
    setSubmitting(true);
    try {
      await submitEnquiry(
        { ...formData, Source: title },
        `${title} — ${formData.fullName || 'New Enquiry'}`
      );
      if (typeof window.gtag_report_conversion === 'function') {
        window.gtag_report_conversion();
      }
      toast.success('Thank you! Your enquiry has been received. Our team will contact you shortly.');
      setFormData({});
      setConsent(false);
    } catch {
      toast.error('Unable to send enquiry right now. Please call +91 7702021277.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E5DED2] rounded-sm p-6 sm:p-10 shadow-sm">
      <h3 className="font-serif text-3xl text-[#081C35] mb-6">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {fields.map((field) => (
            <div key={field.name} className={field.fullWidth ? 'sm:col-span-2' : ''}>
              <label className="block text-xs font-display uppercase tracking-wider text-[#64748B] mb-1.5">
                {field.label} {field.required && '*'}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  rows={3}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
                />
              ) : field.type === 'select' ? (
                <select
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm bg-white focus:outline-none focus:border-[#C9A66B]"
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5DED2] rounded-sm focus:outline-none focus:border-[#C9A66B]"
                />
              )}
            </div>
          ))}
        </div>

        <label className="inline-flex items-start gap-2.5 text-xs text-[#64748B] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 accent-[#081C35]"
          />
          <span>
            I consent to SR Global Visas &amp; Immigrations contacting me regarding this enquiry.
          </span>
        </label>

        <div>
          <LuxuryButton type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Submitting...' : ctaLabel}
          </LuxuryButton>
        </div>
      </form>
    </div>
  );
}
