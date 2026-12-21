// redux/slices/serviceSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  serviceCategories: [],
  services: [],          // Alias so both state.services and state.serviceCategories work
  categories: [],
  subServicesMap: {},
  currentService: null,
  currentDescription: null,
  isSubService: false,
  isLoaded: false,       // Prevents infinite re-fetching
  loading: false,
  error: null,
};

const serviceSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    fetchServicesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchServicesSuccess: (state, action) => {
      const list = Array.isArray(action.payload) ? action.payload : [];
      state.loading = false;
      state.isLoaded = true;
      state.serviceCategories = list;
      state.services = list; // Both keys populated
      state.categories = list.map((p) => p.title || p.name);

      // Build quick lookup map for sub-services by slug and by name
      const map = {};
      list.forEach((pillar) => {
        const subs = pillar.subItems || [];
        const slug = pillar.slug;
        const name = pillar.title || pillar.name;
        if (slug) map[slug] = subs;
        if (name) map[name] = subs;
      });
      state.subServicesMap = map;
    },
    fetchServicesFailure: (state, action) => {
      state.loading = false;
      state.isLoaded = true;
      state.error = action.payload;
    },
    setCurrentDetail: (state, action) => {
      state.currentService = action.payload?.service || null;
      state.currentDescription = action.payload?.description || null;
      state.isSubService = Boolean(action.payload?.isSubService);
    },
  },
});

export const {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  setCurrentDetail,
} = serviceSlice.actions;

export default serviceSlice.reducer;