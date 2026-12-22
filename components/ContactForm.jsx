'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { submitPublicInquiry, resetInquirySubmit } from '@/redux/actions/inquiryActions';
import { fetchAllServices } from '@/redux/actions/serviceActions';

export default function ContactForm() {
  const dispatch = useDispatch();

  const servicesState = useSelector((state) => state.services || {});
  const liveCategories =
    servicesState.serviceCategories || servicesState.services || servicesState.items || [];
  const { submitLoading, submitSuccess, submitError, referenceId } = useSelector(
    (state) => state.inquiries || {}
  );

  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    phone: '',
    serviceCategory: '',
    propertyType: 'Residential Villa',
    location: 'Dubai, UAE',
    estimatedBudget: 'AED 50,000 - 150,000',
    message: '',
  });

  useEffect(() => {
    if (liveCategories.length === 0 && !servicesState.loading) {
      dispatch(fetchAllServices());
    }
  }, [dispatch, liveCategories.length, servicesState.loading]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(submitPublicInquiry(formData));
  };

  const handleReset = () => {
    dispatch(resetInquirySubmit());
    setFormData({
      clientName: '',
      email: '',
      phone: '',
      serviceCategory: '',
      propertyType: 'Residential Villa',
      location: 'Dubai, UAE',
      estimatedBudget: 'AED 50,000 - 150,000',
      message: '',
    });
  };

  if (submitSuccess) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 sm:p-10 text-center shadow-xs">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="font-playfair text-2xl font-bold text-slate-900 mb-2">
          Consultation Request Submitted
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-3">
          Your inquiry has been received. Our senior landscape architect will review your project parameters and contact you within 24 hours.
        </p>
        {referenceId && (
          <div className="inline-block px-4 py-1.5 rounded-lg bg-emerald-100/90 text-emerald-900 font-mono text-xs font-bold mb-6">
            Reference ID: {referenceId}
          </div>
        )}
        <div>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider hover:bg-emerald-900 transition-colors shadow-xs"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700">
          <AlertCircle size={16} className="shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            required
            placeholder="Sheikh Mohammed / John Doe"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="client@domain.ae"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Phone Number (UAE) <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+971 50 000 0000"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Service Category
          </label>
          <select
            name="serviceCategory"
            value={formData.serviceCategory}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          >
            <option value="">General Landscape Consultation</option>
            {liveCategories.map((cat) => {
              const val = cat.title || cat.name;
              return (
                <option key={cat.slug || cat.id || val} value={val}>
                  {val}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Property Typology
          </label>
          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          >
            <option value="Residential Villa">Private Residential Villa</option>
            <option value="Luxury Estate">Luxury Estate / Palace</option>
            <option value="Townhouse Garden">Townhouse Garden</option>
            <option value="Penthouse Terrace">Penthouse Terrace</option>
            <option value="Commercial Development">Commercial / Hospitality</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Target Investment Range
          </label>
          <select
            name="estimatedBudget"
            value={formData.estimatedBudget}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          >
            <option value="Under AED 50,000">Under AED 50,000</option>
            <option value="AED 50,000 - 150,000">AED 50,000 - 150,000</option>
            <option value="AED 150,000 - 300,000">AED 150,000 - 300,000</option>
            <option value="AED 300,000 - 600,000">AED 300,000 - 600,000</option>
            <option value="AED 600,000+">AED 600,000+ (Master Estate)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Project Scope & Site Details <span className="text-rose-500">*</span>
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Please describe community name, plot size, existing trees, pool interest, or expected timeline..."
          className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitLoading}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-800 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-900 disabled:opacity-60 shadow-md"
      >
        {submitLoading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Submitting Scope...
          </>
        ) : (
          <>
            Schedule Site Consultation <ArrowRight size={14} />
          </>
        )}
      </button>
    </form>
  );
}