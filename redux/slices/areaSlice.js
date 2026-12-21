import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  areas: [],
  currentArea: null,
  otherAreas: [],
  kpis: {
    totalZones: 0,
    activeZones: 0,
    totalContracts: 0,
  },
  isLoading: false,
  isLoaded: false,
  error: null,
};

const idsOf = (item) =>
  [item?._id, item?.id, item?.customId, item?.slug].filter(Boolean).map(String);

const areaSlice = createSlice({
  name: 'areas',
  initialState,
  reducers: {
    fetchAreasStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchAreasSuccess: (state, action) => {
      state.isLoading = false;
      state.areas = Array.isArray(action.payload?.areas)
        ? action.payload.areas
        : Array.isArray(action.payload)
        ? action.payload
        : [];
      if (action.payload?.kpis) {
        state.kpis = action.payload.kpis;
      }
      state.isLoaded = true;
      state.error = null;
    },
    fetchAreasFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload || 'Failed to fetch service zones';
      state.isLoaded = true;
    },
    fetchAreaBySlugStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchAreaBySlugSuccess: (state, action) => {
      state.isLoading = false;
      state.currentArea = action.payload?.area || action.payload || null;
      state.otherAreas = Array.isArray(action.payload?.otherAreas)
        ? action.payload.otherAreas
        : [];
      state.error = null;
    },
    fetchAreaBySlugFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload || 'Failed to fetch zone detail';
    },
    addAreaToState: (state, action) => {
      if (action.payload) {
        state.areas = [action.payload, ...state.areas];
        state.kpis.totalZones += 1;
        if (action.payload.status === 'Active Operations') {
          state.kpis.activeZones += 1;
        }
      }
    },
    updateAreaInState: (state, action) => {
      const updated = action.payload;
      if (!updated) return;
      const targetIds = idsOf(updated);
      const index = state.areas.findIndex((a) =>
        idsOf(a).some((x) => targetIds.includes(x))
      );
      if (index !== -1) {
        state.areas[index] = { ...state.areas[index], ...updated };
      }
      if (state.currentArea && idsOf(state.currentArea).some((x) => targetIds.includes(x))) {
        state.currentArea = { ...state.currentArea, ...updated };
      }
    },
    removeAreaFromState: (state, action) => {
      const target = String(action.payload);
      state.areas = state.areas.filter((a) => !idsOf(a).includes(target));
      state.kpis.totalZones = Math.max(0, state.kpis.totalZones - 1);
    },
  },
});

export const {
  fetchAreasStart,
  fetchAreasSuccess,
  fetchAreasFailure,
  fetchAreaBySlugStart,
  fetchAreaBySlugSuccess,
  fetchAreaBySlugFailure,
  addAreaToState,
  updateAreaInState,
  removeAreaFromState,
} = areaSlice.actions;

export default areaSlice.reducer;