import { apiFetch } from '@/lib/api';
import {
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
} from '@/redux/slices/inquirySlice';

// Export reset action so ContactForm can import it directly from here
export { resetInquirySubmit };

export const normalizeInquiry = (i) => {
  if (!i) return null;
  const id = i.customId || i.id || i._id || 'INQ-UNKNOWN';

  return {
    ...i,
    id: String(id),
    _id: String(i._id || id),
    customId: String(i.customId || id),
    clientName: i.clientName || i.name || 'Private Client',
    email: i.email || 'N/A',
    phone: i.phone || 'N/A',
    company: i.company || 'Private Owner',
    serviceCategory: i.serviceCategory || 'Villa Landscape Design',
    propertyType: i.propertyType || 'Residential Villa',
    location: i.location || 'Dubai, UAE',
    estimatedBudget: i.estimatedBudget || 'AED 50,000 - 150,000',
    priority: i.priority || 'Standard',
    status: i.status || 'New Lead',
    message: i.message || '',
    assignedConsultant: i.assignedConsultant || null,
    consultationDate: i.consultationDate || null,
    timeline: Array.isArray(i.timeline) ? i.timeline : [],
    notes: Array.isArray(i.notes) ? i.notes : [],
    createdAt: i.createdAt || new Date().toISOString(),
  };
};

export const submitPublicInquiry = (formData) => async (dispatch) => {
  try {
    dispatch(submitInquiryStart());

    // Dual-map clientName/name so both Joi and Mongoose validate correctly
    const payload = {
      clientName: formData.clientName || formData.name,
      name: formData.clientName || formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company || 'Private Owner',
      serviceCategory: formData.serviceCategory || 'Villa Landscape Design',
      propertyType: formData.propertyType || 'Residential Villa',
      location: formData.location || 'Dubai, UAE',
      estimatedBudget: formData.estimatedBudget || 'AED 50,000 - 150,000',
      priority: formData.priority || 'Standard',
      message: formData.message,
    };

    const json = await apiFetch('/contacts', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const inquiry = normalizeInquiry(json?.data?.inquiry || json?.data);
    const referenceId = json?.data?.referenceId || inquiry?.customId || null;

    dispatch(submitInquirySuccess({ inquiry, referenceId }));
    return { success: true, inquiry, referenceId, message: json?.message };
  } catch (err) {
    const msg = err.message || 'Failed to submit consultation inquiry';
    dispatch(submitInquiryFailure(msg));
    return { success: false, error: msg };
  }
};

export const fetchAdminInquiries = (params = {}) => async (dispatch) => {
  try {
    dispatch(fetchInquiriesStart());

    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.status && params.status !== 'all') query.append('status', params.status);
    if (params.category && params.category !== 'all') query.append('category', params.category);
    if (params.priority && params.priority !== 'all') query.append('priority', params.priority);

    const qs = query.toString();
    const endpoint = `/inquiries/admin/all${qs ? `?${qs}` : ''}`;

    const json = await apiFetch(endpoint);

    const rawList = json?.data?.inquiries || json?.inquiries || [];
    const inquiries = rawList.map(normalizeInquiry);
    const kpis = json?.data?.kpis || {
      total: inquiries.length,
      vipCount: inquiries.filter((i) => i.priority === 'VIP High').length,
      scheduledCount: inquiries.filter((i) => i.status === 'Consultation Scheduled').length,
      closedCount: inquiries.filter((i) => i.status === 'Contract Closed').length,
    };

    dispatch(fetchInquiriesSuccess({ inquiries, kpis }));
    return { inquiries, kpis };
  } catch (err) {
    dispatch(fetchInquiriesFailure(err.message || 'Failed to retrieve inquiries'));
    return { inquiries: [], kpis: {} };
  }
};

export const fetchInquiryById = (id) => async (dispatch) => {
  try {
    dispatch(fetchInquiryByIdStart());
    const json = await apiFetch(`/inquiries/admin/${id}`);
    const inquiry = normalizeInquiry(json?.data || json);
    dispatch(fetchInquiryByIdSuccess(inquiry));
    return inquiry;
  } catch (err) {
    dispatch(fetchInquiryByIdFailure(err.message || 'Inquiry record not found'));
    return null;
  }
};

export const updateInquiryStatus = (id, payload) => async (dispatch) => {
  try {
    const json = await apiFetch(`/inquiries/admin/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });

    const updated = normalizeInquiry(json?.data || json);
    if (updated) {
      dispatch(updateInquiryInState(updated));
    }
    return true;
  } catch (err) {
    console.error('Failed to update inquiry status:', err.message);
    return false;
  }
};

export const assignConsultant = (id, consultant) => async (dispatch) => {
  try {
    const json = await apiFetch(`/inquiries/admin/${id}/assign`, {
      method: 'PATCH',
      body: JSON.stringify({ consultant }),
    });

    const updated = normalizeInquiry(json?.data || json);
    if (updated) {
      dispatch(updateInquiryInState(updated));
    }
    return true;
  } catch (err) {
    console.error('Failed to assign consultant:', err.message);
    return false;
  }
};

export const addInquiryNote = (id, text) => async (dispatch) => {
  try {
    const json = await apiFetch(`/inquiries/admin/${id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });

    const updated = normalizeInquiry(json?.data || json);
    if (updated) {
      dispatch(updateInquiryInState(updated));
    }
    return true;
  } catch (err) {
    console.error('Failed to log internal note:', err.message);
    return false;
  }
};

export const deleteInquiry = (id) => async (dispatch) => {
  try {
    await apiFetch(`/inquiries/admin/${id}`, {
      method: 'DELETE',
    });
    dispatch(removeInquiryFromState(id));
    return true;
  } catch (err) {
    console.error('Failed to delete inquiry:', err.message);
    return false;
  }
};