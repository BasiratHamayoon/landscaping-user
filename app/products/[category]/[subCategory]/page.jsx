// app/(user)/products/[category]/[subCategory]/page.jsx
'use client';

import React, { Suspense } from 'react';
import { useParams } from 'next/navigation';
import CategoryView from '@/components/products/CategoryView';
import { Loader2 } from 'lucide-react';

function ProductsSkeleton() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-slate-500">
      <Loader2 className="w-8 h-8 animate-spin text-emerald-700 mb-3" />
      <p className="text-sm font-medium">Loading collection...</p>
    </div>
  );
}

export default function SubCategoryPage() {
  const params = useParams();
  const category = params?.category;
  const subCategory = params?.subCategory;

  return (
    <div className="min-h-screen bg-[#fafbfa] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<ProductsSkeleton />}>
          <CategoryView categorySlug={category} subSlug={subCategory} />
        </Suspense>
      </div>
    </div>
  );
}