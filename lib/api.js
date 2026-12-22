// lib/api.js
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||   "https://nam-landscaping-backend-kpny.vercel.app/api/v1";

export async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  // Attach token if present for admin routes (customer requests remain unauthenticated)
  let authHeaders = {};
  if (typeof window !== "undefined") {
    const token =
      localStorage.getItem("maple_admin_token") ||
      localStorage.getItem("token") ||
      localStorage.getItem("adminToken");
    if (token) {
      authHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...(options.headers || {}),
    },
    ...options,
  };

  const res = await fetch(url, config);
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(json?.message || `API error: ${res.status}`);
  }

  return json;
}

/**
 * Normalizes backend ServicePillar or SubService entities.
 */
export function normalizeService(item) {
  if (!item) return null;
  const id = item.id || item._id;
  const title = item.title || item.name || "Service";
  const slug = item.slug || "";
  const subItems = Array.isArray(item.subItems)
    ? item.subItems.map(normalizeService)
    : [];

  return {
    id: String(id),
    _id: String(id),
    title,
    name: title,
    slug,
    tagline: item.tagline || "",
    shortDescription: item.shortDescription || item.description || "",
    description: item.description || item.shortDescription || "",
    image: item.image || item.coverImage || "",
    coverImage: item.coverImage || item.image || "",
    startingPrice: Number(item.startingPrice || item.price || 0),
    price: Number(item.price || item.startingPrice || 0),
    duration: item.duration || "N/A",
    warranty: item.warranty || "Included",
    features: Array.isArray(item.features) ? item.features : [],
    benefits: Array.isArray(item.benefits) ? item.benefits : [],
    process: Array.isArray(item.process) ? item.process : [],
    href: item.href || `/services/${slug}`,
    packageCount: item.packageCount ?? subItems.length,
    subItems,
    parentSlug: item.parentSlug || item.pillarSlug || null,
    parentName: item.parentName || null,
    status: item.status || "Active",
  };
}

/**
 * Extracts the pillars array from getPublicServices response:
 * res.data.serviceCategories or res.data.pillars
 */
export function extractServicesFromResponse(json) {
  if (!json) return [];
  const d = json.data || json;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d.serviceCategories)) return d.serviceCategories;
  if (Array.isArray(d.pillars)) return d.pillars;
  if (Array.isArray(d.services)) return d.services;
  return [];
}

// Public API Requests - Services
export async function fetchAllServicesApi() {
  const json = await apiFetch("/services");
  return extractServicesFromResponse(json).map(normalizeService);
}

export async function fetchServiceBySlugApi(slug) {
  const json = await apiFetch(`/services/${encodeURIComponent(slug)}`);
  return {
    service: normalizeService(json.data?.service),
    description: json.data?.description || null,
    isSubService: Boolean(json.data?.isSubService),
  };
}

export async function fetchSubServiceBySlugApi(serviceSlug, subServiceSlug) {
  const json = await apiFetch(
    `/services/${encodeURIComponent(serviceSlug)}/${encodeURIComponent(subServiceSlug)}`
  );
  return {
    parent: normalizeService(json.data?.parent),
    service: normalizeService(json.data?.service || json.data?.sub),
    description: json.data?.description || null,
    isSubService: true,
  };
}

export const toSlug = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Public API Requests - Contact / Inquiries
export async function submitContactApi(formData) {
  return await apiFetch("/contacts", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}