// redux/slices/productSlice.js
import { createSlice } from '@reduxjs/toolkit';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const initialState = {
  products: [],
  filteredProducts: [],
  categories: [],
  subCategoriesMap: {}, // e.g. { 'Outdoor Palms': ['Architectural Palms', 'Specimen Date Palms'] }
  selectedCategory: 'all',
  selectedSubCategory: 'all',
  priceRange: [0, 50000],
  maxPrice: 25000,
  sortBy: 'featured',
  searchQuery: '',
  inStockOnly: false,
  pagination: { total: 0, page: 1, pages: 1, limit: 40 },
  loading: false,
  error: null,
};

const applyFilters = (state) => {
  let list = Array.isArray(state.products) ? [...state.products] : [];

  // 1. Slug-Tolerant Category Filter
  if (state.selectedCategory && state.selectedCategory !== 'all') {
    const targetCatSlug = toSlug(state.selectedCategory);
    list = list.filter((p) => {
      const pCatSlug = toSlug(p.category || p.categorySlug || '');
      return pCatSlug === targetCatSlug || String(p.category).toLowerCase() === String(state.selectedCategory).toLowerCase();
    });
  }

  // 2. Slug-Tolerant SubCategory Filter
  if (state.selectedSubCategory && state.selectedSubCategory !== 'all') {
    const targetSubSlug = toSlug(state.selectedSubCategory);
    list = list.filter((p) => {
      const pSubSlug = toSlug(p.subCategory || p.subCategorySlug || '');
      return pSubSlug === targetSubSlug || String(p.subCategory).toLowerCase() === String(state.selectedSubCategory).toLowerCase();
    });
  }

  // 3. Search Filter
  if (state.searchQuery && state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        String(p.title || '').toLowerCase().includes(q) ||
        String(p.description || '').toLowerCase().includes(q) ||
        String(p.category || '').toLowerCase().includes(q) ||
        String(p.subCategory || '').toLowerCase().includes(q) ||
        String(p.sku || '').toLowerCase().includes(q)
    );
  }

  // 4. Price Filter (Guard against 0 max budget)
  const maxBudget = Number(state.priceRange?.[1]) || state.maxPrice || 50000;
  const minBudget = Number(state.priceRange?.[0]) || 0;
  if (maxBudget > 0) {
    list = list.filter((p) => {
      const price = Number(p.price) || 0;
      return price >= minBudget && price <= maxBudget;
    });
  }

  // 5. In-Stock Filter
  if (state.inStockOnly) {
    list = list.filter((p) => p.inStock && Number(p.stock) > 0);
  }

  // 6. Sorting
  if (state.sortBy === 'price-low') {
    list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
  } else if (state.sortBy === 'price-high') {
    list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
  } else if (state.sortBy === 'name-asc') {
    list.sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
  } else if (state.sortBy === 'featured') {
    list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  state.filteredProducts = list;
};

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess: (state, action) => {
      const { products = [], maxPrice, pagination } = action.payload || {};
      state.products = products;
      state.loading = false;
      state.error = null;
      state.pagination = pagination || state.pagination;

      const calculatedMax = Number(maxPrice) > 0 ? Number(maxPrice) : 25000;
      state.maxPrice = calculatedMax;
      state.priceRange = [0, calculatedMax];

      // Dynamically extract unique categories
      const extractedCategories = Array.from(
        new Set(products.map((p) => p.category).filter(Boolean))
      );
      state.categories = extractedCategories;

      // Dynamically extract subcategories per category
      const subMap = {};
      products.forEach((p) => {
        if (p.category && p.subCategory) {
          if (!subMap[p.category]) {
            subMap[p.category] = new Set();
          }
          subMap[p.category].add(p.subCategory);
        }
      });

      const finalSubMap = {};
      Object.keys(subMap).forEach((cat) => {
        finalSubMap[cat] = Array.from(subMap[cat]);
      });
      state.subCategoriesMap = finalSubMap;

      applyFilters(state);
    },
    fetchProductsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload || 'all';
      state.selectedSubCategory = 'all';
      applyFilters(state);
    },
    setSelectedSubCategory: (state, action) => {
      state.selectedSubCategory = action.payload || 'all';
      applyFilters(state);
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
      applyFilters(state);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      applyFilters(state);
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      applyFilters(state);
    },
    setInStockOnly: (state, action) => {
      state.inStockOnly = action.payload;
      applyFilters(state);
    },
    resetFilters: (state) => {
      state.selectedCategory = 'all';
      state.selectedSubCategory = 'all';
      state.priceRange = [0, state.maxPrice || 25000];
      state.sortBy = 'featured';
      state.searchQuery = '';
      state.inStockOnly = false;
      applyFilters(state);
    },
  },
});

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setSelectedCategory,
  setSelectedSubCategory,
  setPriceRange,
  setSortBy,
  setSearchQuery,
  setInStockOnly,
  resetFilters,
} = productSlice.actions;

export default productSlice.reducer;