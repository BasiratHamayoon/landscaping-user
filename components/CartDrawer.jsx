// components/CartDrawer.jsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectCartOpen,
  selectCartCount,
  selectCartTotal,
  hideCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from '@/redux/actions/cartActions';
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';

export default function CartDrawer() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const isOpen = useSelector(selectCartOpen);
  const totalCount = useSelector(selectCartCount);
  const totalAmount = useSelector(selectCartTotal);

  if (!isOpen) return null;

  const handleProceedToCheckout = () => {
    dispatch(hideCart());
    router.push('/checkout');
  };

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => dispatch(hideCart())}
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-white text-slate-900 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Top Header (Visible above navbar) */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/90">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-slate-900 leading-tight">
                Your Nursery Cart
              </h2>
              <p className="text-xs text-slate-500">
                {totalCount} {totalCount === 1 ? 'specimen' : 'specimens'} selected
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(hideCart())}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition"
            aria-label="Close Nursery Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-5 divide-y divide-slate-100">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 border border-emerald-200/60">
                <ShoppingBag className="w-8 h-8 opacity-60" />
              </div>
              <p className="text-base font-serif font-bold text-slate-900 mb-1">
                Your nursery cart is empty
              </p>
              <p className="text-xs text-slate-500 max-w-xs mb-6">
                Explore our acclimatized specimen palms, frangipani, and ancient olive trees.
              </p>
              <button
                onClick={() => {
                  dispatch(hideCart());
                  router.push('/products');
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-800 text-white font-medium text-xs hover:bg-emerald-900 transition shadow-sm"
              >
                Browse Specimen Catalog
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id || item._id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                <div className="relative w-20 h-20 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200/80">
                  <Image
                    src={item.image}
                    alt={item.title || item.name}
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-serif font-bold text-slate-900 leading-snug line-clamp-1">
                        {item.title || item.name}
                      </h4>
                      <button
                        onClick={() => dispatch(removeFromCart(item.id || item._id))}
                        className="text-slate-400 hover:text-red-600 transition p-0.5"
                        title="Remove specimen"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-emerald-800 font-semibold uppercase tracking-wider mt-0.5">
                      {item.category || 'Specimen'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button
                        onClick={() =>
                          dispatch(updateQuantity(item.id || item._id, item.quantity - 1))
                        }
                        className="p-1 hover:bg-slate-200/70 text-slate-600 rounded-l transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          dispatch(updateQuantity(item.id || item._id, item.quantity + 1))
                        }
                        className="p-1 hover:bg-slate-200/70 text-slate-600 rounded-r transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-slate-900">
                      {(item.price * item.quantity).toLocaleString()} AED
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Specimen Subtotal:</span>
                <span className="font-semibold text-slate-900">
                  {totalAmount.toLocaleString()} AED
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Crane Offloading & Planting:</span>
                <span className="text-emerald-800 font-medium">Included / Site Review</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline text-sm">
                <span className="font-serif font-bold text-slate-900">Estimated Total:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-slate-900">
                    {totalAmount.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-emerald-800">AED</span>
                </div>
              </div>
            </div>

            {/* Direct Backend Checkout Action */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-800 text-white font-semibold text-xs uppercase tracking-wider hover:bg-emerald-900 active:scale-[0.99] transition shadow-md"
            >
              <CreditCard className="w-4 h-4 text-emerald-300" />
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 ml-1 text-emerald-300" />
            </button>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <button
                onClick={() => dispatch(clearCart())}
                className="hover:text-red-600 transition underline"
              >
                Empty Cart
              </button>
              <span className="flex items-center gap-1 text-slate-600">
                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                The Maple Landscaping LLC
              </span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}