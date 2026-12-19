// redux/slices/serviceSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  services: [],
  pillars: [],
  categories: [],
  selectedCategory: 'all',
  searchQuery: '',
  loading: false,
  error: null,
};

export const serviceSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    fetchServicesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchServicesSuccess: (state, action) => {
      state.services = action.payload || [];
      state.loading = false;
      state.error = null;

      // Extract unique service categories
      const cats = Array.from(
        new Set(action.payload.map((s) => s.category).filter(Boolean))
      );
      state.categories = cats;
    },
    fetchServicesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    fetchPillarsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPillarsSuccess: (state, action) => {
      state.pillars = action.payload || [];
      state.loading = false;
      state.error = null;
    },
    fetchPillarsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    createServiceSuccess: (state, action) => {
      state.services.unshift(action.payload);
    },
    updateServiceSuccess: (state, action) => {
      const index = state.services.findIndex(
        (s) => (s.id || s._id) === (action.payload.id || action.payload._id)
      );
      if (index !== -1) {
        state.services[index] = action.payload;
      }
    },
    deleteServiceSuccess: (state, action) => {
      state.services = state.services.filter(
        (s) => (s.id || s._id) !== action.payload
      );
    },

    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchPillarsStart,
  fetchPillarsSuccess,
  fetchPillarsFailure,
  createServiceSuccess,
  updateServiceSuccess,
  deleteServiceSuccess,
  setSelectedCategory,
  setSearchQuery,
} = serviceSlice.actions;

export default serviceSlice.reducer;