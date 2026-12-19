// redux/actions/productActions.js
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setSelectedCategory,
  setSelectedSubCategory,
  setPriceRange,
  setSortBy,
  setSearchQuery,
  setInStockOnly,
} from '../slices/productSlice';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5001/api/v1';

export const fetchProducts = (params = {}) => async (dispatch) => {
  try {
    dispatch(fetchProductsStart());

    const queryParams = new URLSearchParams();
    if (params.category && params.category !== 'all') queryParams.append('category', params.category);
    if (params.subCategory && params.subCategory !== 'all') queryParams.append('subCategory', params.subCategory);
    if (params.search) queryParams.append('search', params.search);
    if (params.minPrice !== undefined) queryParams.append('minPrice', params.minPrice);
    if (params.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice);
    if (params.inStock !== undefined) queryParams.append('inStock', params.inStock);
    if (params.sort) queryParams.append('sort', params.sort);
    if (params.limit) queryParams.append('limit', params.limit || 40);

    const url = `${API_BASE}/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.statusText}`);
    }

    const json = await res.json();
    
    // Normalize payload from { statusCode: 200, data: { products: [...], maxPrice: 18500 } }
    let rawProducts = [];
    let maxPrice = 25000;
    let pagination = { total: 0, page: 1, pages: 1 };

    if (json.data && Array.isArray(json.data.products)) {
      rawProducts = json.data.products;
      maxPrice = json.data.maxPrice || 25000;
      pagination = json.data.pagination || pagination;
    } else if (Array.isArray(json.data)) {
      rawProducts = json.data;
    } else if (Array.isArray(json.products)) {
      rawProducts = json.products;
      maxPrice = json.maxPrice || 25000;
    }

    const normalizedProducts = rawProducts.map((p) => ({
      _id: p._id || p.id,
      id: p._id || p.id,
      title: p.title || p.name || 'Specimen Plant',
      name: p.title || p.name || 'Specimen Plant',
      sku: p.sku || 'ML-SPEC',
      category: p.category || 'General',
      categorySlug: p.categorySlug || (p.category ? p.category.toLowerCase().replace(/\s+/g, '-') : 'general'),
      subCategory: p.subCategory || 'Specimens',
      subCategorySlug: p.subCategorySlug || (p.subCategory ? p.subCategory.toLowerCase().replace(/\s+/g, '-') : 'specimens'),
      price: Number(p.price) || 0,
      comparePrice: Number(p.comparePrice || p.oldPrice || 0),
      oldPrice: Number(p.comparePrice || p.oldPrice || 0),
      stock: p.stock !== undefined ? p.stock : 10,
      inStock: p.inStock !== undefined ? p.inStock : (p.stock > 0),
      image: p.image || p.coverImage || 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=1200&q=80',
      description: p.description || '',
      features: Array.isArray(p.features) ? p.features : [],
      sunlight: p.sunlight || 'Full Sun',
      watering: p.watering || 'Moderate',
      isFeatured: !!p.isFeatured,
      slug: p.slug || p._id,
    }));

    dispatch(
      fetchProductsSuccess({
        products: normalizedProducts,
        maxPrice,
        pagination,
      })
    );
  } catch (error) {
    console.error('Error fetching products:', error);
    dispatch(fetchProductsFailure(error.message));
  }
};

export const filterByCategory = (category) => (dispatch) => {
  dispatch(setSelectedCategory(category));
  dispatch(setSelectedSubCategory('all'));
};

export const filterBySubCategory = (subCategory) => (dispatch) => {
  dispatch(setSelectedSubCategory(subCategory));
};

export const filterByPrice = (range) => (dispatch) => {
  dispatch(setPriceRange(range));
};

export const changeSortOrder = (sort) => (dispatch) => {
  dispatch(setSortBy(sort));
};

export const searchProductsAction = (query) => (dispatch) => {
  dispatch(setSearchQuery(query));
};

export const toggleInStockFilter = (inStockOnly) => (dispatch) => {
  dispatch(setInStockOnly(inStockOnly));
};

// Aliases for compatibility
export const fetchProductsAction = fetchProducts;
export const setSelectedCategoryAction = filterByCategory;