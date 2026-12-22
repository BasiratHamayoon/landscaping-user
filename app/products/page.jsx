// app/(user)/products/page.jsx
'use client';

import React, { useEffect, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '@/redux/actions/productActions';
import CategoryView from '@/components/products/CategoryView';
import { Sparkles, Trees, ShieldCheck, Truck, RefreshCw, Loader2 } from 'lucide-react';

function ProductsSkeleton() {
  return (
    <div className="py-12 flex flex-col items-center justify-center text-slate-500">
      <Loader2 className="w-8 h-8 animate-spin text-emerald-700 mb-3" />
      <p className="text-sm font-medium">Loading botanical collection...</p>
    </div>
  );
}

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.products || {});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#fafbfa] text-slate-900 pt-28 pb-20 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Botanical Hero Header */}
      <section className="relative border-b border-slate-200/80 bg-gradient-to-b from-white via-emerald-50/20 to-[#fafbfa] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                The Maple Landscaping LLC Nursery
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                Architectural Palms & Specimen Plants
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
                Acclimatized for the UAE climate. Certified mature specimens sourced for luxury villas, private estates, and hospitality landscapes across Dubai and Abu Dhabi.
              </p>
            </div>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 shrink-0">
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <Trees className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-xs font-medium text-slate-700">Acclimatized Specimens</span>
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-xs font-medium text-slate-700">Pest Treated & Certified</span>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-xs font-medium text-slate-700">UAE Crane Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog wrapped in Suspense */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {error ? (
          <div className="p-8 my-8 text-center rounded-2xl bg-red-50 border border-red-200 text-red-800 max-w-xl mx-auto shadow-sm">
            <p className="font-semibold text-base mb-2">Unable to load plant catalog</p>
            <p className="text-sm text-red-600 mb-4">{error}</p>
            <button
              onClick={() => dispatch(fetchProducts())}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 text-white hover:bg-emerald-900 transition-colors text-sm font-medium shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
              Retry Connection
            </button>
          </div>
        ) : (
          <Suspense fallback={<ProductsSkeleton />}>
            <CategoryView />
          </Suspense>
        )}
      </main>
    </div>
  );
}