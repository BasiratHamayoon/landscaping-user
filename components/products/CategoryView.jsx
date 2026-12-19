// components/products/CategoryView.jsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterByCategory,
  filterBySubCategory,
  filterByPrice,
  changeSortOrder,
  searchProductsAction,
  toggleInStockFilter,
} from '@/redux/actions/productActions';
import { resetFilters } from '@/redux/slices/productSlice';
import ProductCard from './ProductCard';
import {
  SlidersHorizontal,
  Search,
  RotateCcw,
  ChevronRight,
  TreePine,
  X,
  Layers,
  CircleDollarSign,
} from 'lucide-react';

export default function CategoryView() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const productState = useSelector((state) => state.products || {});
  const {
    products = [],
    filteredProducts = [],
    categories = [],
    subCategoriesMap = {},
    selectedCategory = 'all',
    selectedSubCategory = 'all',
    priceRange = [0, 50000],
    maxPrice = 25000,
    sortBy = 'featured',
    searchQuery = '',
    inStockOnly = false,
    loading = false,
  } = productState;

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync with URL query parameters when navigating from Navbar
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const urlSubCategory = searchParams.get('subCategory');

    if (urlCategory) {
      dispatch(filterByCategory(urlCategory));
    }
    if (urlSubCategory) {
      dispatch(filterBySubCategory(urlSubCategory));
    }
  }, [searchParams, dispatch]);

  const getCategoryCount = (categoryName) => {
    if (!Array.isArray(products)) return 0;
    if (!categoryName || categoryName === 'all') return products.length;
    return products.filter(
      (p) =>
        p?.category &&
        String(p.category).toLowerCase().trim() === String(categoryName).toLowerCase().trim()
    ).length;
  };

  const getSubCategoryCount = (subCategoryName) => {
    if (!Array.isArray(products) || !subCategoryName) return 0;
    return products.filter(
      (p) =>
        p?.subCategory &&
        String(p.subCategory).toLowerCase().trim() === String(subCategoryName).toLowerCase().trim()
    ).length;
  };

  const activeSubCategories = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'all') return [];
    if (!subCategoriesMap || typeof subCategoriesMap !== 'object') return [];

    // Find key case-insensitively
    const matchedKey = Object.keys(subCategoriesMap).find(
      (k) => k.toLowerCase() === selectedCategory.toLowerCase()
    );

    return matchedKey && Array.isArray(subCategoriesMap[matchedKey])
      ? subCategoriesMap[matchedKey]
      : [];
  }, [selectedCategory, subCategoriesMap]);

  const currentMaxBudget = priceRange?.[1] ?? maxPrice ?? 25000;

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    dispatch(filterByPrice([0, val]));
  };

  return (
    <div className="w-full">
      {/* Search & Sort Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        {/* Search Input */}
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search specimen palms, frangipani, olive trees..."
            value={searchQuery || ''}
            onChange={(e) => dispatch(searchProductsAction(e.target.value))}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 transition"
          />
          {searchQuery && (
            <button
              onClick={() => dispatch(searchProductsAction(''))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort & Mobile Trigger */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium hover:bg-emerald-100 transition shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 hidden sm:inline whitespace-nowrap">
              Sort by:
            </span>
            <select
              value={sortBy || 'featured'}
              onChange={(e) => dispatch(changeSortOrder(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 transition"
            >
              <option value="featured">Featured Specimens</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* ================= DESKTOP SIDEBAR ================= */}
        <aside className="hidden lg:block lg:col-span-1 space-y-6 sticky top-28">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            {/* Header & Reset */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-slate-900 font-serif font-bold text-lg">
                <Layers className="w-5 h-5 text-emerald-700" />
                <span>Categories</span>
              </div>
              <button
                onClick={() => dispatch(resetFilters())}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Category Navigation */}
            <div className="space-y-1.5">
              <button
                onClick={() => dispatch(filterByCategory('all'))}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-800 text-white font-semibold shadow-sm'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <TreePine className="w-4 h-4 opacity-80" />
                  <span>All Specimens</span>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === 'all'
                      ? 'bg-emerald-900/40 text-emerald-100'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {getCategoryCount('all')}
                </span>
              </button>

              {Array.isArray(categories) &&
                categories.map((cat) => {
                  const count = getCategoryCount(cat);
                  const isSelected =
                    selectedCategory &&
                    String(selectedCategory).toLowerCase().trim() === String(cat).toLowerCase().trim();

                  return (
                    <div key={cat} className="space-y-1">
                      <button
                        onClick={() => dispatch(filterByCategory(cat))}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-emerald-800 text-white font-semibold shadow-sm'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <ChevronRight
                            className={`w-3.5 h-3.5 transition-transform ${
                              isSelected ? 'rotate-90 text-emerald-200' : 'text-slate-400'
                            }`}
                          />
                          <span>{cat}</span>
                        </div>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-emerald-900/40 text-emerald-100'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {count}
                        </span>
                      </button>

                      {/* Subcategories accordion */}
                      {isSelected && activeSubCategories.length > 0 && (
                        <div className="pl-6 pr-1 pt-1 pb-2 space-y-1 border-l-2 border-emerald-200 ml-4">
                          <button
                            onClick={() => dispatch(filterBySubCategory('all'))}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                              selectedSubCategory === 'all'
                                ? 'bg-emerald-100 text-emerald-900 font-bold'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                            }`}
                          >
                            <span>All {cat}</span>
                            <span className="text-[10px] text-slate-500">({count})</span>
                          </button>
                          {activeSubCategories.map((sub) => {
                            const subCount = getSubCategoryCount(sub);
                            const isSubSelected =
                              selectedSubCategory &&
                              String(selectedSubCategory).toLowerCase().trim() ===
                                String(sub).toLowerCase().trim();

                            return (
                              <button
                                key={sub}
                                onClick={() => dispatch(filterBySubCategory(sub))}
                                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                                  isSubSelected
                                    ? 'bg-emerald-100 text-emerald-900 font-bold'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                }`}
                              >
                                <span>{sub}</span>
                                <span className="text-[10px] text-slate-500">({subCount})</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>

            {/* Budget Slider */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <CircleDollarSign className="w-3.5 h-3.5 text-emerald-700" />
                  Max Budget
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {currentMaxBudget.toLocaleString()} AED
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={maxPrice || 25000}
                step="500"
                value={currentMaxBudget}
                onChange={handlePriceChange}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-800"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>0 AED</span>
                <span>{(maxPrice || 25000).toLocaleString()} AED</span>
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 group-hover:text-slate-900 transition">
                  In-Stock Only
                </span>
                <input
                  type="checkbox"
                  checked={!!inStockOnly}
                  onChange={(e) => dispatch(toggleInStockFilter(e.target.checked))}
                  className="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-700 focus:ring-offset-0 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </aside>

        {/* ================= MAIN PRODUCTS GRID ================= */}
        <div className="lg:col-span-3">
          {/* Active Filter Indicators */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-semibold text-slate-500">
              Showing <span className="text-slate-900 font-bold">{filteredProducts.length}</span> of{' '}
              {products.length} specimens:
            </span>

            {selectedCategory && selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                Category: <strong>{selectedCategory}</strong>
                <button
                  onClick={() => dispatch(filterByCategory('all'))}
                  className="hover:text-emerald-700 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {selectedSubCategory && selectedSubCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                Sub-Category: <strong>{selectedSubCategory}</strong>
                <button
                  onClick={() => dispatch(filterBySubCategory('all'))}
                  className="hover:text-emerald-700 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {inStockOnly && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                In-Stock Only
                <button
                  onClick={() => dispatch(toggleInStockFilter(false))}
                  className="hover:text-emerald-700 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {(selectedCategory !== 'all' ||
              selectedSubCategory !== 'all' ||
              inStockOnly ||
              searchQuery) && (
              <button
                onClick={() => dispatch(resetFilters())}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline ml-2"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Cards or Empty State */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 animate-pulse shadow-sm"
                >
                  <div className="w-full aspect-[4/3] bg-slate-100 rounded-xl" />
                  <div className="h-4 bg-slate-100 rounded w-1/3" />
                  <div className="h-5 bg-slate-200 rounded w-4/5" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-slate-200 rounded w-1/4" />
                    <div className="h-9 bg-slate-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-sm my-8">
              <TreePine className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-serif font-bold text-slate-900 mb-1">
                No matching specimens found
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Try loosening your filters or resetting the category selection.
              </p>
              <button
                onClick={() => dispatch(resetFilters())}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 text-white font-medium text-sm hover:bg-emerald-900 transition shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id || product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}