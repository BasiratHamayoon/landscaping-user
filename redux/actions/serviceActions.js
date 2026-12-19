// redux/actions/serviceActions.js
import {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchPillarsStart,
  fetchPillarsSuccess,
  fetchPillarsFailure,
  createServiceSuccess,
  updateServiceSuccess,
  deleteServiceSuccess,
} from '../slices/serviceSlice';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5001/api/v1';

// Default landscape fallback image for services without a cover image
const DEFAULT_SERVICE_IMAGE =
  'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80';

const normalizeService = (srv) => ({
  _id: srv._id || srv.id,
  id: srv._id || srv.id,
  title: srv.title || srv.name || 'Landscaping Service',
  name: srv.title || srv.name || 'Landscaping Service',
  slug:
    srv.slug ||
    (srv.title || srv.name || 'service')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
  tagline: srv.tagline || '',
  shortDescription: srv.shortDescription || srv.description?.slice(0, 150) || '',
  description: srv.description || '',
  category: srv.category || 'Landscape Architecture',
  price: Number(srv.price || srv.startingPrice) || 0,
  startingPrice: Number(srv.startingPrice || srv.price) || 0,
  image: srv.image || srv.coverImage || DEFAULT_SERVICE_IMAGE,
  coverImage: srv.coverImage || srv.image || DEFAULT_SERVICE_IMAGE,
  features: Array.isArray(srv.features) ? srv.features : [],
  deliverables: Array.isArray(srv.deliverables) ? srv.deliverables : [],
  status: srv.status || 'Active',
  isFeatured: !!srv.isFeatured,
});

// ================= FETCH ALL SERVICES =================
export const fetchServices = (params = {}) => async (dispatch) => {
  try {
    dispatch(fetchServicesStart());

    const queryParams = new URLSearchParams();
    if (params.category) queryParams.append('category', params.category);
    if (params.status) queryParams.append('status', params.status);
    if (params.search) queryParams.append('search', params.search);

    const url = `${API_BASE}/services${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch services: ${res.statusText}`);
    }

    const json = await res.json();

    let rawServices = [];
    if (json.data && Array.isArray(json.data.services)) {
      rawServices = json.data.services;
    } else if (Array.isArray(json.data)) {
      rawServices = json.data;
    } else if (Array.isArray(json.services)) {
      rawServices = json.services;
    }

    const normalizedServices = rawServices.map(normalizeService);
    dispatch(fetchServicesSuccess(normalizedServices));
  } catch (error) {
    console.error('Error fetching services:', error);
    dispatch(fetchServicesFailure(error.message));
  }
};

// ================= FETCH PILLARS =================
export const fetchPillars = () => async (dispatch) => {
  try {
    dispatch(fetchPillarsStart());

    const res = await fetch(`${API_BASE}/services/pillars`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch pillars: ${res.statusText}`);
    }

    const json = await res.json();
    const rawPillars = Array.isArray(json.data) ? json.data : [];
    dispatch(fetchPillarsSuccess(rawPillars));
  } catch (error) {
    console.error('Error fetching pillars:', error);
    dispatch(fetchPillarsFailure(error.message));
  }
};

// ================= CREATE SERVICE =================
export const createServiceAction = (formData) => async (dispatch) => {
  try {
    const isMultipart = typeof FormData !== 'undefined' && formData instanceof FormData;
    const headers = isMultipart ? {} : { 'Content-Type': 'application/json' };
    const body = isMultipart ? formData : JSON.stringify(formData);

    const res = await fetch(`${API_BASE}/services`, {
      method: 'POST',
      headers,
      body,
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to create service');

    const created = normalizeService(json.data || json);
    dispatch(createServiceSuccess(created));
    return { success: true, data: created };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ================= UPDATE SERVICE =================
export const updateServiceAction = (id, formData) => async (dispatch) => {
  try {
    const isMultipart = typeof FormData !== 'undefined' && formData instanceof FormData;
    const headers = isMultipart ? {} : { 'Content-Type': 'application/json' };
    const body = isMultipart ? formData : JSON.stringify(formData);

    const res = await fetch(`${API_BASE}/services/${id}`, {
      method: 'PUT',
      headers,
      body,
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to update service');

    const updated = normalizeService(json.data || json);
    dispatch(updateServiceSuccess(updated));
    return { success: true, data: updated };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ================= DELETE SERVICE =================
export const deleteServiceAction = (id) => async (dispatch) => {
  try {
    const res = await fetch(`${API_BASE}/services/${id}`, {
      method: 'DELETE',
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to delete service');

    dispatch(deleteServiceSuccess(id));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Explicit aliases for compatibility across admin dashboard and storefront
export const fetchServicesAction = fetchServices;
export const fetchPillarsAction = fetchPillars;