'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X, Search, ArrowRight, Leaf, MapPin, Package, Loader2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [catalog, setCatalog] = useState({ services: [], products: [], areas: [] });
  const inputRef = useRef(null);
  const router = useRouter();

  // Load live catalog once when modal opens for instantaneous search
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    async function loadSearchIndex() {
      try {
        const [servicesRes, productsRes, areasRes] = await Promise.allSettled([
          apiFetch('/services'),
          apiFetch('/products'),
          apiFetch('/service-areas'),
        ]);

        if (!isMounted) return;

        const liveServices =
          servicesRes.status === 'fulfilled'
            ? servicesRes.value?.data?.subServices || servicesRes.value?.data?.services || []
            : [];
        const livePillars =
          servicesRes.status === 'fulfilled'
            ? servicesRes.value?.data?.pillars || servicesRes.value?.data?.serviceCategories || []
            : [];
        const liveProducts =
          productsRes.status === 'fulfilled'
            ? productsRes.value?.data?.products || productsRes.value?.data || []
            : [];
        const liveAreas =
          areasRes.status === 'fulfilled'
            ? areasRes.value?.data?.areas || areasRes.value?.data || []
            : [];

        setCatalog({
          services: [...livePillars, ...liveServices],
          products: Array.isArray(liveProducts) ? liveProducts : [],
          areas: Array.isArray(liveAreas) ? liveAreas : [],
        });
      } catch (e) {
        console.warn('Failed to prefetch search catalog:', e.message);
      }
    }

    loadSearchIndex();

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Real-time filtering against live DB items
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    const q = query.toLowerCase().trim();
    const matched = [];

    // 1. Search Services & Pillars
    catalog.services.forEach((s) => {
      const title = s.title || s.name || '';
      if (title.toLowerCase().includes(q)) {
        matched.push({
          type: s.pillar || s.pillarSlug ? 'Service Package' : 'Landscape Pillar',
          name: title,
          href: s.parentSlug
            ? `/services/${s.parentSlug}/${s.slug}`
            : `/services/${s.slug}`,
          category: 'Services',
        });
      }
    });

    // 2. Search Products
    catalog.products.forEach((p) => {
      const title = p.name || p.title || '';
      if (title.toLowerCase().includes(q)) {
        matched.push({
          type: 'Botanical Product',
          name: title,
          href: `/products/${p.categorySlug || 'catalog'}/${p.slug || p._id}`,
          category: 'Products',
        });
      }
    });

    // 3. Search Operational Areas / Zones
    catalog.areas.forEach((a) => {
      const name = a.name || a.title || a;
      if (typeof name === 'string' && name.toLowerCase().includes(q)) {
        matched.push({
          type: 'Dubai Zone',
          name,
          href: `/area-we-serve/${toSlug(name)}`,
          category: 'Areas',
        });
      }
    });

    // 4. Default Static Core Pages
    const staticPages = [
      { name: 'Home', href: '/' },
      { name: 'Master Services Catalog', href: '/services' },
      { name: 'VIP Landscape Consultation', href: '/contact' },
      { name: 'Operational Communities', href: '/area-we-serve' },
    ];

    staticPages.forEach((pg) => {
      if (pg.name.toLowerCase().includes(q)) {
        matched.push({ type: 'Page', name: pg.name, href: pg.href, category: 'Navigation' });
      }
    });

    setResults(matched.slice(0, 10));
    setLoading(false);
  }, [query, catalog]);

  const handleSelect = (href) => {
    onClose();
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 flex items-start justify-center px-4 pt-[10vh]">
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-top-4 duration-200">
          {/* Input Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
            <Search size={20} className="shrink-0 text-emerald-500" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search landscape packages, travertine coping, pools, zones..."
              className="flex-1 bg-transparent text-base text-slate-100 placeholder-slate-500 outline-none"
            />
            {loading && <Loader2 size={18} className="animate-spin text-slate-400" />}
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
            >
              <X size={18} />
            </button>
          </div>

          {/* Prompt Message */}
          {query.trim().length > 0 && query.trim().length < 2 && (
            <div className="px-5 py-8 text-center text-sm text-slate-400">
              Type at least 2 characters to query The Maple Landscaping database...
            </div>
          )}

          {/* No Results */}
          {query.trim().length >= 2 && results.length === 0 && !loading && (
            <div className="px-5 py-10 text-center">
              <p className="mb-1 text-sm text-slate-400">No active offerings found for</p>
              <p className="text-sm font-semibold text-slate-200">&ldquo;{query}&rdquo;</p>
              <p className="mt-2 text-xs text-slate-500">
                Try searching for &quot;Infinity Pool&quot;, &quot;Pergola&quot;, or &quot;Emirates Hills&quot;
              </p>
            </div>
          )}

          {/* Results List */}
          {results.length > 0 && (
            <div className="max-h-[50vh] divide-y divide-slate-800/50 overflow-y-auto py-2">
              {results.map((result, i) => (
                <button
                  key={`${result.href}-${i}`}
                  onClick={() => handleSelect(result.href)}
                  className="group flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-emerald-950/30"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 transition-colors group-hover:border-emerald-500/40 group-hover:bg-emerald-900/30">
                    {result.category === 'Areas' ? (
                      <MapPin size={15} className="text-emerald-400" />
                    ) : result.category === 'Products' ? (
                      <Package size={15} className="text-emerald-400" />
                    ) : (
                      <Leaf size={15} className="text-emerald-400" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-200 group-hover:text-emerald-400">
                      {result.name}
                    </p>
                    <p className="text-xs text-slate-400">{result.type}</p>
                  </div>
                  <ArrowRight
                    size={15}
                    className="shrink-0 text-slate-600 transition-colors group-hover:text-emerald-400"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Quick Links */}
          {query.trim().length === 0 && (
            <div className="px-5 py-6">
              <p className="mb-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Featured Architectural Divisions
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Infinity Pools & Water Features', href: '/services/swimming-pools' },
                  { name: 'Timber & Aluminum Pergolas', href: '/services/pergolas-gazebos' },
                  { name: 'Softscaping & Palms', href: '/services/softscaping-desert-horticulture' },
                  { name: 'Smart Irrigation Systems', href: '/services/smart-irrigation' },
                  { name: 'Emirates Hills Projects', href: '/area-we-serve/emirates-hills' },
                  { name: 'Palm Jumeirah Projects', href: '/area-we-serve/palm-jumeirah' },
                ].map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleSelect(link.href)}
                    className="flex items-center gap-2 rounded-lg border border-slate-800/60 bg-slate-950/50 px-3 py-2 text-left text-sm text-slate-300 transition-colors hover:border-emerald-500/40 hover:bg-emerald-950/20 hover:text-emerald-300"
                  >
                    <ArrowRight size={12} className="text-slate-500" />
                    <span className="truncate">{link.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer Bar */}
          <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/60 px-5 py-3 text-[11px] text-slate-400">
            <div className="flex items-center gap-3">
              <span>
                <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Esc
                </kbd>{' '}
                to exit
              </span>
              <span>
                <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                  ↵
                </kbd>{' '}
                to view
              </span>
            </div>
            <span>The Maple Landscaping LLC</span>
          </div>
        </div>
      </div>
    </div>
  );
}