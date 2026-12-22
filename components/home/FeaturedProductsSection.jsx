'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, ArrowRight, Package } from 'lucide-react';
import { apiFetch, toSlug } from '@/lib/api';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&auto=format&fit=crop';

const normalizeProduct = (p = {}) => {
  if (!p || typeof p !== 'object') return null;

  const name = p.name || p.title || 'Landscape Product';
  const images =
    Array.isArray(p.images) && p.images.length > 0
      ? p.images
      : p.image
      ? [p.image]
      : p.thumbnail
      ? [p.thumbnail]
      : [];

  const categoryObj =
    Array.isArray(p.categories) && p.categories.length > 0
      ? p.categories[0]
      : p.category;

  return {
    id: String(p._id || p.id || ''),
    name,
    slug: p.slug || toSlug(name),
    price: Number(p.price || p.startingPrice || p.basePrice || 0),
    image: images[0] || FALLBACK_IMAGE,
    category:
      typeof categoryObj === 'string'
        ? categoryObj
        : categoryObj?.name || categoryObj?.title || null,
    categorySlug:
      (typeof categoryObj === 'object' && categoryObj?.slug) || p.categorySlug || 'catalog',
    isFeatured: Boolean(p.isFeatured || p.featured || p.isHero),
    unit: p.unit || p.priceUnit || '',
    inStock: p.inStock !== false,
  };
};

const formatProductPrice = (price, unit) => {
  const n = Number(price || 0);
  if (!n) return 'Consult for Pricing';
  const formatted = n.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `AED ${formatted}${unit ? ` / ${unit}` : ''}`;
};

export default function FeaturedProductsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  // Load live products from GET /api/v1/products (guest friendly, no auth)
  useEffect(() => {
    let isMounted = true;

    async function loadFeaturedProducts() {
      try {
        const json = await apiFetch('/products');
        const data = json?.data || json;
        const rawList = Array.isArray(data)
          ? data
          : data?.products || data?.items || data?.featured || [];

        const normalized = rawList.map(normalizeProduct).filter(Boolean);
        if (isMounted) setProducts(normalized);
      } catch (err) {
        console.warn('Featured products load notice:', err.message);
        if (isMounted) setProducts([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadFeaturedProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  // Prioritize backend-flagged featured items, fall back to full catalog
  const featured = useMemo(() => {
    const flagged = products.filter((p) => p.isFeatured);
    return flagged.length > 0 ? flagged : products;
  }, [products]);

  // Derive category filter pills from live DB categories
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(featured.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique.slice(0, 5)];
  }, [featured]);

  const visible = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? featured
        : featured.filter((p) => p.category === activeCategory);
    return filtered.slice(0, 6);
  }, [featured, activeCategory]);

  return (
    <section className="relative py-16 md:py-24 bg-gray-50/70 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="px-8 sm:px-12 lg:px-20 xl:px-28 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-4 border border-primary/20">
            <Sparkles size={12} className="text-amber-500" />
            Botanical Catalog
          </div>

          <h2 className="font-serif-elegant text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-darkText leading-tight mb-3">
            Featured <span className="text-primary">Products</span>
          </h2>

          <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
            Hand-selected specimen plants, trees, and landscape supplies curated by our horticulture specialists — available for delivery across Dubai.
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 animate-pulse">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-xl bg-white border border-gray-100 overflow-hidden">
                <div className="aspect-[4/3] bg-gray-100" />
                <div className="p-4">
                  <div className="h-4 w-3/4 bg-gray-100 rounded" />
                  <div className="h-3 w-1/3 bg-gray-100 rounded mt-2.5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Category Filters + Product Grid */}
        {!loading && visible.length > 0 && (
          <>
            {categories.length > 1 && (
              <div className="flex items-center justify-center flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-[11px] font-semibold px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                      activeCategory === cat
                        ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {visible.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.categorySlug}/${product.slug}`}
                  className="group relative rounded-xl overflow-hidden bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(31,90,31,0.14)] transition-all duration-500 block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300" />

                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-md text-primary text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                      <Package size={10} />
                      {product.category || 'Product'}
                    </div>

                    {!product.inStock && (
                      <div className="absolute top-3 right-3 z-10 bg-rose-600/90 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                        Out of Stock
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10 text-white">
                      <h3 className="text-sm md:text-[15px] font-bold leading-snug group-hover:text-emerald-300 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[11px] font-semibold text-amber-300 mt-1">
                        {formatProductPrice(product.price, product.unit)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && visible.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-gray-500 font-medium">
              Our featured botanical catalog is being restocked.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 mt-4 text-xs font-bold tracking-wider uppercase text-primary hover:underline"
            >
              Browse Our Services Instead <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {/* CTA */}
        {!loading && visible.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 bg-white hover:bg-primary text-darkText hover:text-white border border-gray-200 hover:border-primary text-xs font-bold tracking-wider px-7 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary/20"
            >
              VIEW ALL PRODUCTS
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}