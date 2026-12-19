// app/(user)/checkout/page.jsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '@/redux/actions/cartActions';
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  ArrowLeft,
  Loader2,
  Phone,
  CreditCard,
  Building,
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotal);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [orderComplete, setOrderComplete] = useState(null);

  const [formData, setFormData] = useState({
    customerName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    location: 'Dubai, UAE',
    paymentMethod: 'Cash on Delivery',
    customerMessage: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5001/api/v1';

    // Matches Joi checkoutValidation & checkoutEcommerceOrder
    const payload = {
      customerName: formData.customerName.trim(),
      contactPerson: (formData.contactPerson || formData.customerName).trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      location: `${formData.address.trim()}, ${formData.location.trim()}`,
      paymentMethod: formData.paymentMethod,
      customerMessage: formData.customerMessage.trim(),
      items: items.map((item) => ({
        productId: String(item.id || item._id),
        name: item.title || item.name,
        category: item.category || 'Garden Accents',
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
        image: item.image || '',
      })),
    };

    try {
      const res = await fetch(`${API_BASE}/orders/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || 'Failed to place order.');
      }

      setOrderComplete(json.data);
      dispatch(clearCart());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    const orderDoc = orderComplete.order || orderComplete;
    const refId = orderComplete.referenceId || orderDoc.customId || orderDoc.id;
    const invNo = orderComplete.invoiceNo || `INV-${refId?.replace('ORD-', '')}`;

    return (
      <div className="min-h-screen bg-[#fafbfa] text-slate-900 pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-sm text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-slate-900 mb-2">
            Specimen Order Placed Successfully!
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Thank you, <strong>{orderDoc.customerName}</strong>. Your order has been registered under:
          </p>

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl font-mono font-bold text-emerald-900 text-sm">
              Order ID: {refId}
            </div>
            <div className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl font-mono font-bold text-slate-800 text-sm">
              {invNo}
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-8 max-w-sm mx-auto leading-relaxed">
            The Maple Landscaping LLC project team will review your site access and contact you on{' '}
            <strong>{orderDoc.phone}</strong> regarding crane scheduling and delivery.
          </p>

          <Link
            href="/products"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-emerald-800 text-white font-semibold text-xs uppercase tracking-wider hover:bg-emerald-900 transition shadow-sm"
          >
            Return to Specimen Nursery
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#fafbfa] text-slate-900 pt-32 pb-20 px-4 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-serif font-bold mb-2">Your Nursery Bag is Empty</h2>
        <p className="text-sm text-slate-600 mb-6">Please select specimen plants before checking out.</p>
        <Link
          href="/products"
          className="px-6 py-3 rounded-xl bg-emerald-800 text-white text-xs font-semibold uppercase tracking-wider hover:bg-emerald-900 transition"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbfa] text-slate-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-800 mb-2 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Continue Browsing
          </Link>
          <h1 className="text-3xl font-serif font-bold text-slate-900">
            Nursery Checkout & Site Delivery
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checkout Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6"
          >
            <h2 className="text-lg font-serif font-bold text-slate-900 pb-3 border-b border-slate-100">
              1. Client & Delivery Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  required
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="e.g. Sheikh Mohammed Al Falasi"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="client@domain.ae"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  UAE Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+971 50 123 4567"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  Street Address & Villa Number *
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Villa 42, Street 12, Emirates Hills"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  Emirate / Location *
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                >
                  <option value="Dubai, UAE">Dubai, UAE</option>
                  <option value="Abu Dhabi, UAE">Abu Dhabi, UAE</option>
                  <option value="Sharjah, UAE">Sharjah, UAE</option>
                  <option value="Ajman, UAE">Ajman, UAE</option>
                  <option value="Ras Al Khaimah, UAE">Ras Al Khaimah, UAE</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  Site Notes / Crane Access Requirements (Optional)
                </label>
                <textarea
                  name="customerMessage"
                  rows="3"
                  value={formData.customerMessage}
                  onChange={handleChange}
                  placeholder="Notes on villa gate clearance, existing irrigation lines, or craning over boundary walls..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-lg font-serif font-bold text-slate-900 pb-3">
                2. Payment Preference
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.paymentMethod === 'Cash on Delivery'
                      ? 'border-emerald-800 bg-emerald-50/50 text-emerald-950 font-semibold'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={formData.paymentMethod === 'Cash on Delivery'}
                    onChange={handleChange}
                    className="text-emerald-800 focus:ring-emerald-700"
                  />
                  <span className="text-xs">Cash upon Site Delivery</span>
                </label>

                <label
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.paymentMethod === 'Bank Transfer'
                      ? 'border-emerald-800 bg-emerald-50/50 text-emerald-950 font-semibold'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Bank Transfer"
                    checked={formData.paymentMethod === 'Bank Transfer'}
                    onChange={handleChange}
                    className="text-emerald-800 focus:ring-emerald-700"
                  />
                  <span className="text-xs">Direct UAE Bank Wire</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-emerald-800 text-white font-semibold text-xs uppercase tracking-wider hover:bg-emerald-900 transition flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Order with Database...</span>
                </>
              ) : (
                <span>Confirm Order ({totalAmount.toLocaleString()} AED)</span>
              )}
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-serif font-bold text-slate-900 pb-3 border-b border-slate-100">
              Selected Specimens ({items.length})
            </h2>

            <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id || item._id} className="py-3 flex gap-3 items-center">
                  <div className="relative w-14 h-14 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <Image
                      src={item.image}
                      alt={item.title || item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-serif font-bold text-slate-900 truncate">
                      {item.title || item.name}
                    </h4>
                    <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900 shrink-0">
                    {(item.price * item.quantity).toLocaleString()} AED
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Specimen Subtotal:</span>
                <span className="font-semibold text-slate-900">
                  {totalAmount.toLocaleString()} AED
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Crane Offloading & Acclimatization:</span>
                <span className="text-emerald-800 font-semibold">Included</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline text-base">
                <span className="font-serif font-bold text-slate-900">Total Due:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-slate-900">
                    {totalAmount.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-emerald-800">AED</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 text-xs text-slate-600">
              <Truck className="w-5 h-5 text-emerald-800 shrink-0" />
              <span>Dedicated transport across Dubai, Abu Dhabi, and Northern Emirates.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}