import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  inquiries: [],
  kpis: {
    total: 0,
    vipCount: 0,
    scheduledCount: 0,
    closedCount: 0,
  },
  currentInquiry: null,
  isLoading: false,
  isLoaded: false,
  error: null,
  submitLoading: false,
  submitSuccess: false,
  submitError: null,
  referenceId: null,
};

const idsOf = (item) =>
  [item?._id, item?.id, item?.customId].filter(Boolean).map(String);

const inquirySlice = createSlice({
  name: 'inquiries',
  initialState,
  reducers: {
    submitInquiryStart: (state) => {
      state.submitLoading = true;
      state.submitSuccess = false;
      state.submitError = null;
      state.referenceId = null;
    },
    submitInquirySuccess: (state, action) => {
      state.submitLoading = false;
      state.submitSuccess = true;
      state.submitError = null;
      state.referenceId = action.payload?.referenceId || null;
      if (action.payload?.inquiry) {
        state.inquiries = [action.payload.inquiry, ...state.inquiries];
        state.kpis.total += 1;
      }
    },
    submitInquiryFailure: (state, action) => {
      state.submitLoading = false;
      state.submitSuccess = false;
      state.submitError = action.payload || 'Failed to submit consultation inquiry';
    },
    resetInquirySubmit: (state) => {
      state.submitLoading = false;
      state.submitSuccess = false;
      state.submitError = null;
      state.referenceId = null;
    },
    fetchInquiriesStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchInquiriesSuccess: (state, action) => {
      state.isLoading = false;
      state.inquiries = Array.isArray(action.payload?.inquiries)
        ? action.payload.inquiries
        : Array.isArray(action.payload)
        ? action.payload
        : [];
      if (action.payload?.kpis) {
        state.kpis = action.payload.kpis;
      }
      state.isLoaded = true;
      state.error = null;
    },
    fetchInquiriesFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload || 'Failed to retrieve inquiries';
      state.isLoaded = true;
    },
    fetchInquiryByIdStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchInquiryByIdSuccess: (state, action) => {
      state.isLoading = false;
      state.currentInquiry = action.payload || null;
      state.error = null;
    },
    fetchInquiryByIdFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload || 'Inquiry record not found';
    },
    updateInquiryInState: (state, action) => {
      const updated = action.payload;
      if (!updated) return;
      const targetIds = idsOf(updated);
      const index = state.inquiries.findIndex((i) =>
        idsOf(i).some((id) => targetIds.includes(id))
      );
      if (index !== -1) {
        state.inquiries[index] = { ...state.inquiries[index], ...updated };
      }
      if (state.currentInquiry && idsOf(state.currentInquiry).some((id) => targetIds.includes(id))) {
        state.currentInquiry = { ...state.currentInquiry, ...updated };
      }
    },
    addNoteToInquiryInState: (state, action) => {
      const { id, note } = action.payload;
      const target = String(id);
      const index = state.inquiries.findIndex((i) => idsOf(i).includes(target));
      if (index !== -1) {
        const existing = Array.isArray(state.inquiries[index].notes)
          ? state.inquiries[index].notes
          : [];
        state.inquiries[index].notes = [note, ...existing];
      }
      if (state.currentInquiry && idsOf(state.currentInquiry).includes(target)) {
        const existing = Array.isArray(state.currentInquiry.notes)
          ? state.currentInquiry.notes
          : [];
        state.currentInquiry.notes = [note, ...existing];
      }
    },
    removeInquiryFromState: (state, action) => {
      const target = String(action.payload);
      state.inquiries = state.inquiries.filter((i) => !idsOf(i).includes(target));
      state.kpis.total = Math.max(0, state.kpis.total - 1);
      if (state.currentInquiry && idsOf(state.currentInquiry).includes(target)) {
        state.currentInquiry = null;
      }
    },
  },
});

export const {
  submitInquiryStart,
  submitInquirySuccess,
  submitInquiryFailure,
  resetInquirySubmit,
  fetchInquiriesStart,
  fetchInquiriesSuccess,
  fetchInquiriesFailure,
  fetchInquiryByIdStart,
  fetchInquiryByIdSuccess,
  fetchInquiryByIdFailure,
  updateInquiryInState,
  addNoteToInquiryInState,
  removeInquiryFromState,
} = inquirySlice.actions;

export default inquirySlice.reducer;