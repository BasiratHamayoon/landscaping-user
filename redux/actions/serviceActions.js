// redux/actions/serviceActions.js
import {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  setCurrentDetail,
} from '../slices/serviceSlice';
import {
  fetchAllServicesApi,
  fetchServiceBySlugApi,
  fetchSubServiceBySlugApi,
} from '@/lib/api';

// Primary action: fetches all service pillars and their packages
export const fetchAllServices = () => async (dispatch) => {
  try {
    dispatch(fetchServicesStart());
    const services = await fetchAllServicesApi();
    dispatch(fetchServicesSuccess(services));
    return services;
  } catch (err) {
    dispatch(fetchServicesFailure(err.message || 'Failed to load services'));
    return [];
  }
};

// Alias export so both `fetchServices` and `fetchAllServices` work everywhere
export const fetchServices = fetchAllServices;

// Fetch single service category/pillar by slug
export const fetchServiceDetail = (slug) => async (dispatch) => {
  try {
    dispatch(fetchServicesStart());
    const detail = await fetchServiceBySlugApi(slug);
    dispatch(setCurrentDetail(detail));
    return detail;
  } catch (err) {
    dispatch(fetchServicesFailure(err.message || 'Failed to load service'));
    return null;
  }
};

// Fetch sub-service package by parentSlug and subServiceSlug
export const fetchSubServiceDetail = (serviceSlug, subServiceSlug) => async (dispatch) => {
  try {
    dispatch(fetchServicesStart());
    const detail = await fetchSubServiceBySlugApi(serviceSlug, subServiceSlug);
    dispatch(setCurrentDetail(detail));
    return detail;
  } catch (err) {
    dispatch(fetchServicesFailure(err.message || 'Failed to load package'));
    return null;
  }
};