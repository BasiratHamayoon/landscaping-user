import { apiFetch } from '@/lib/api';
import {
  fetchAreasStart,
  fetchAreasSuccess,
  fetchAreasFailure,
  fetchAreaBySlugStart,
  fetchAreaBySlugSuccess,
  fetchAreaBySlugFailure,
  addAreaToState,
  updateAreaInState,
  removeAreaFromState,
} from '@/redux/slices/areaSlice';

export const normalizeArea = (a) => {
  if (!a) return null;
  const id = a.customId || a.id || a._id;
  return {
    ...a,
    id: String(id),
    _id: String(a._id || id),
    customId: String(a.customId || id),
    name: a.name || 'Service Zone',
    slug: a.slug,
    sectorCode: a.sectorCode || 'DXB-SEC-01',
    emirate: a.emirate || 'Dubai',
    status: a.status || 'Active Operations',
    activeContractsCount: Number(a.activeContractsCount ?? 1),
    waterPermitStatus: a.waterPermitStatus || 'DEWA Approved',
    avgProjectBudget: a.avgProjectBudget || 'AED 150,000',
    leadEngineers: Array.isArray(a.leadEngineers) ? a.leadEngineers : [],
    propertyTypes: Array.isArray(a.propertyTypes) ? a.propertyTypes : ['Luxury Estates', 'Private Villas'],
    description: a.description || '',
    image: a.image || a.coverImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80',
    coverImage: a.coverImage || a.image || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80',
  };
};

export const fetchAreas = () => async (dispatch) => {
  try {
    dispatch(fetchAreasStart());
    const json = await apiFetch('/areas');
    const rawList =
      json?.data?.areaList ||
      json?.data?.areas ||
      json?.areaList ||
      json?.areas ||
      [];
    const areas = rawList.map(normalizeArea);
    dispatch(fetchAreasSuccess({ areas }));
    return areas;
  } catch (err) {
    dispatch(fetchAreasFailure(err.message || 'Failed to load service areas'));
    return [];
  }
};

export const fetchPublicAreaBySlug = (slug) => async (dispatch) => {
  try {
    dispatch(fetchAreaBySlugStart());
    const json = await apiFetch(`/areas/${slug}`);
    const area = normalizeArea(json?.data?.area || json?.data?.areaData || json?.area || json?.data);
    const otherAreas = (
      json?.data?.otherAreas ||
      json?.data?.areaList ||
      json?.otherAreas ||
      []
    ).map(normalizeArea);
    dispatch(fetchAreaBySlugSuccess({ area, otherAreas }));
    return { area, otherAreas };
  } catch (err) {
    dispatch(fetchAreaBySlugFailure(err.message || 'Failed to load zone detail'));
    return null;
  }
};

export const fetchAdminAreas = (params = {}) => async (dispatch) => {
  try {
    dispatch(fetchAreasStart());
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.status && params.status !== 'all') query.append('status', params.status);
    const qs = query.toString();
    const endpoint = `/areas/admin/all${qs ? `?${qs}` : ''}`;
    const json = await apiFetch(endpoint);
    const rawList = json?.data?.areas || json?.areas || [];
    const areas = rawList.map(normalizeArea);
    const kpis = json?.data?.kpis || {
      totalZones: areas.length,
      activeZones: areas.filter((a) => a.status === 'Active Operations').length,
      totalContracts: areas.reduce((sum, a) => sum + (Number(a.activeContractsCount) || 0), 0),
    };
    dispatch(fetchAreasSuccess({ areas, kpis }));
    return { areas, kpis };
  } catch (err) {
    dispatch(fetchAreasFailure(err.message || 'Failed to load admin zones'));
    return { areas: [], kpis: {} };
  }
};

export const createArea = (formData) => async (dispatch) => {
  try {
    const isForm = typeof FormData !== 'undefined' && formData instanceof FormData;
    const json = await apiFetch('/areas/admin', {
      method: 'POST',
      body: isForm ? formData : JSON.stringify(formData),
    });
    const created = normalizeArea(json?.data || json);
    if (created) dispatch(addAreaToState(created));
    return created;
  } catch (err) {
    throw err;
  }
};

export const updateArea = (id, formData) => async (dispatch) => {
  try {
    const isForm = typeof FormData !== 'undefined' && formData instanceof FormData;
    const json = await apiFetch(`/areas/admin/${id}`, {
      method: 'PUT',
      body: isForm ? formData : JSON.stringify(formData),
    });
    const updated = normalizeArea(json?.data || json);
    if (updated) dispatch(updateAreaInState(updated));
    return updated;
  } catch (err) {
    throw err;
  }
};

export const deleteArea = (id) => async (dispatch) => {
  try {
    await apiFetch(`/areas/admin/${id}`, {
      method: 'DELETE',
    });
    dispatch(removeAreaFromState(id));
    return true;
  } catch (err) {
    throw err;
  }
};