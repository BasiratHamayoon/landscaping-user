// components/products/ProductCard.jsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';
import { ShoppingBag, Check, Sun, Droplets, ShieldCheck, Sparkles } from 'lucide-react';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        id: product.id || product._id,
        _id: product.id || product._id,
        name: product.title || product.name,
        title: product.title || product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        subCategory: product.subCategory,
        quantity: 1,
      })
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discountPercent =
    product.comparePrice > product.price
      ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
      : null;

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300">
      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          priority={product.isFeatured}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-emerald-300 text-[11px] font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Specimen
            </span>
          )}

          {discountPercent ? (
            <span className="ml-auto px-2 py-0.5 rounded-full bg-emerald-800 text-white text-[11px] font-bold shadow-sm">
              Save {discountPercent}%
            </span>
          ) : null}
        </div>

        {/* Stock Status Pill */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-medium border border-slate-200/80 shadow-sm">
            <span
              className={`w-2 h-2 rounded-full ${
                product.inStock && product.stock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'
              }`}
            />
            {product.inStock && product.stock > 0
              ? `${product.stock} in Nursery`
              : 'By Pre-Order'}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2">
          {/* Category & SubCategory */}
          <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-semibold uppercase tracking-wider">
            <span>{product.category}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 lowercase font-medium">{product.subCategory}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-serif font-bold text-slate-900 group-hover:text-emerald-900 transition-colors line-clamp-2 leading-snug">
            {product.title}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Sun & Water indicators */}
          <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              {product.sunlight}
            </span>
            <span className="inline-flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-blue-500" />
              {product.watering}
            </span>
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                {product.price.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-emerald-800">AED</span>
            </div>
            {product.comparePrice > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {product.comparePrice.toLocaleString()} AED
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-all shadow-sm ${
              added
                ? 'bg-emerald-900 text-white'
                : 'bg-emerald-800 text-white hover:bg-emerald-900 active:scale-95'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}