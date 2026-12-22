'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { X, Search, ArrowRight, Leaf, MapPin, Package, Loader2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [catalog, setCatalog] = useState({ services: [], products: [], areas: [] });
  const inputRef = useRef(null);
  const router = useRouter();
  const [, startTransition] = useTransition();

  // 1. Fetch live database catalog on modal open (services, products, areas)
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    async function loadCatalog() {
      try {
        const [servicesRes, productsRes, areasRes] = await Promise.allSettled([
          apiFetch('/services'),
          apiFetch('/products'),
          apiFetch('/areas'), // Fixed from /service-areas
        ]);

        if (!isMounted) return;

        // Parse services / subservices / pillars
        const sVal = servicesRes.status === 'fulfilled' ? servicesRes.value?.data || servicesRes.value : {};
        const liveServices = Array.isArray(sVal)
          ? sVal
          : [
              ...(Array.isArray(sVal?.services) ? sVal.services : []),
              ...(Array.isArray(sVal?.serviceCategories) ? sVal.serviceCategories : []),
              ...(Array.isArray(sVal?.pillars) ? sVal.pillars : []),
              ...(Array.isArray(sVal?.subServices) ? sVal.subServices : []),
            ];

        // Parse products
        const pVal = productsRes.status === 'fulfilled' ? productsRes.value?.data || productsRes.value : {};
        const liveProducts = Array.isArray(pVal)
          ? pVal
          : Array.isArray(pVal?.products)
          ? pVal.products
          : [];

        // Parse operational areas
        const aVal = areasRes.status === 'fulfilled' ? areasRes.value?.data || areasRes.value : {};
        const liveAreas = Array.isArray(aVal)
          ? aVal
          : Array.isArray(aVal?.areas)
          ? aVal.areas
          : [];

        setCatalog({
          services: liveServices,
          products: liveProducts,
          areas: liveAreas,
        });
      } catch (err) {
        console.warn('Catalog search preload notice:', err.message);
      }
    }

    loadCatalog();

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  // 2. Focus input & manage window scroll lock
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // 3. Escape key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // 4. Live Search Handler with Backend `/search` Query + In-Memory Fallback
  useEffect(() => {
    const cleanQ = query.trim();

    if (cleanQ.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    let active = true;

    const timer = setTimeout(async () => {
      const qLower = cleanQ.toLowerCase();
      const matched = [];

      // A. Try direct backend /search API if available
      try {
        const backendSearch = await apiFetch(`/search?q=${encodeURIComponent(cleanQ)}`).catch(() => null);
        const bData = backendSearch?.data || backendSearch;

        if (bData && typeof bData === 'object') {
          // If backend returns categorized results
          const bServices = Array.isArray(bData.services) ? bData.services : [];
          const bProducts = Array.isArray(bData.products) ? bData.products : [];
          const bAreas = Array.isArray(bData.areas) ? bData.areas : [];

          bServices.forEach((s) => {
            matched.push({
              type: 'Landscape Service',
              category: 'Services',
              name: s.title || s.name,
              href: s.slug ? `/services/${s.slug}` : '/services',
            });
          });

          bProducts.forEach((p) => {
            matched.push({
              type: 'Botanical Product',
              category: 'Products',
              name: p.name || p.title,
              href: p.slug ? `/products/${p.slug}` : '/products',
            });
          });

          bAreas.forEach((a) => {
            const name = a.name || a.title || a;
            matched.push({
              type: 'Service Area',
              category: 'Areas',
              name,
              href: `/area-we-serve/${a.slug || toSlug(name)}`,
            });
          });
        }
      } catch {
        // Silently fallback to catalog index
      }

      // B. Match against preloaded live database catalog
      if (matched.length === 0) {
        // Match Services
        catalog.services.forEach((s) => {
          const title = s.title || s.name || '';
          if (title.toLowerCase().includes(qLower)) {
            matched.push({
              type: s.parentSlug ? 'Specialist Sub-Service' : 'Architectural Service',
              category: 'Services',
              name: title,
              href: s.parentSlug ? `/services/${s.parentSlug}/${s.slug}` : `/services/${s.slug || toSlug(title)}`,
            });
          }
        });

        // Match Products
        catalog.products.forEach((p) => {
          const name = p.name || p.title || '';
          if (name.toLowerCase().includes(qLower)) {
            matched.push({
              type: p.category || 'Landscape Supply',
              category: 'Products',
              name,
              href: `/products/${p.slug || p._id}`,
            });
          }
        });

        // Match Areas
        catalog.areas.forEach((a) => {
          const name = typeof a === 'string' ? a : a.name || a.title || '';
          if (name.toLowerCase().includes(qLower)) {
            matched.push({
              type: 'Dubai Community',
              category: 'Areas',
              name,
              href: `/area-we-serve/${a.slug || toSlug(name)}`,
            });
          }
        });

        // Static Key Pages
        const staticPages = [
          { name: 'Home', href: '/', type: 'Overview' },
          { name: 'Master Services Catalog', href: '/services', type: 'Solutions' },
          { name: 'Book Site Survey & Consultation', href: '/contact', type: 'Consultation' },
          { name: 'Areas We Serve in Dubai', href: '/area-we-serve', type: 'Locations' },
        ];

        staticPages.forEach((p) => {
          if (p.name.toLowerCase().includes(qLower)) {
            matched.push({
              name: p.name,
              href: p.href,
              type: p.type,
              category: 'Navigation',
            });
          }
        });
      }

      // Deduplicate results by href
      const uniqueResults = [];
      const seen = new Set();
      for (const item of matched) {
        if (!seen.has(item.href)) {
          seen.add(item.href);
          uniqueResults.push(item);
        }
      }

      if (active) {
        setResults(uniqueResults.slice(0, 8));
        setLoading(false);
      }
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, catalog]);

  const handleSelect = (href) => {
    onClose();
    startTransition(() => {
      router.push(href);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center p-4 sm:p-6 pt-[12vh] md:pt-[15vh]">
      {/* Light Clean Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Clean White Modal Box */}
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl transition-all">
        {/* Search Header Bar */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 bg-white">
          <Search size={20} className="shrink-0 text-emerald-800" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search luxury pools, pergolas, travertine, areas..."
            className="flex-1 bg-transparent text-sm sm:text-base font-normal text-slate-900 placeholder-slate-400 outline-none"
          />
          {loading && <Loader2 size={18} className="animate-spin text-emerald-700 shrink-0" />}
          {query.length > 0 && !loading && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={16} />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-1 rounded-lg border border-slate-200/80 px-2 py-1 text-[11px] font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Short Query Prompt */}
        {query.trim().length > 0 && query.trim().length < 2 && (
          <div className="px-6 py-8 text-center text-xs text-slate-400">
            Type at least 2 characters to search across services, plants, and communities...
          </div>
        )}

        {/* No Results Found */}
        {query.trim().length >= 2 && results.length === 0 && !loading && (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-semibold text-slate-800 mb-1">No matches found</p>
            <p className="text-xs text-slate-500">
              We couldn&apos;t find anything matching &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Try searching for &quot;Swimming Pool&quot;, &quot;Pergola&quot;, &quot;Softscaping&quot;, or &quot;Palm Jumeirah&quot;.
            </p>
          </div>
        )}

        {/* Live Search Results List */}
        {results.length > 0 && (
          <div className="max-h-[380px] divide-y divide-slate-100 overflow-y-auto py-1">
            {results.map((item, idx) => (
              <button
                key={`${item.href}-${idx}`}
                onClick={() => handleSelect(item.href)}
                className="group flex w-full items-center gap-3.5 px-5 py-3 text-left transition-colors hover:bg-[#fafbfa]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100/70 group-hover:bg-emerald-100 transition-colors">
                  {item.category === 'Areas' ? (
                    <MapPin size={16} />
                  ) : item.category === 'Products' ? (
                    <Package size={16} />
                  ) : (
                    <Leaf size={16} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-slate-400">{item.type}</p>
                </div>

                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 group-hover:text-emerald-700 bg-slate-100 group-hover:bg-emerald-50 px-2 py-0.5 rounded-md transition-colors">
                  {item.category}
                </span>

                <ArrowRight
                  size={14}
                  className="shrink-0 text-slate-300 group-hover:text-emerald-800 group-hover:translate-x-0.5 transition-all"
                />
              </button>
            ))}
          </div>
        )}

        {/* Default Suggested Links (When Search Input is Empty) */}
        {query.trim().length === 0 && (
          <div className="p-5 sm:p-6 bg-white">
            <span className="block text-[10px] uppercase font-bold tracking-[0.18em] text-slate-400 mb-3">
              Popular Architectural Inquiries
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { name: 'Swimming Pools & Waterfalls', href: '/services/swimming-pools' },
                { name: 'Bespoke Pergolas & Gazebos', href: '/services/pergolas-gazebos' },
                { name: 'Softscaping & Palm Specimen', href: '/services/softscaping' },
                { name: 'Smart DEWA Irrigation', href: '/services/smart-irrigation' },
                { name: 'Palm Jumeirah Projects', href: '/area-we-serve/palm-jumeirah' },
                { name: 'Emirates Hills Projects', href: '/area-we-serve/emirates-hills' },
              ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleSelect(item.href)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#fafbfa] px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-900 transition-colors"
                >
                  <ArrowRight size={12} className="text-emerald-700 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clean Footer Bar */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-[#fafbfa] px-5 py-2.5 text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                ESC
              </kbd>{' '}
              to close
            </span>
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                ↵
              </kbd>{' '}
              to select
            </span>
          </div>
          <span className="font-medium text-slate-500">The Maple Landscaping LLC</span>
        </div>
      </div>
    </div>
  );
}