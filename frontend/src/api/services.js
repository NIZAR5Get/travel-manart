// src/api/services.js
import api from './axios'

// ── Auth ──────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.post('/auth/profile/update', data),
}

// ── Trips ─────────────────────────────────────────────────────
export const tripsAPI = {
  getAll: (params) => api.get('/trips', { params }),
  getFeatured: () => api.get('/trips/featured'),
  getBySlug: (slug) => api.get(`/trips/${slug}`),
  getCountries: () => api.get('/trips/countries'),
  getCategories: () => api.get('/trips/categories'),

  // Admin
  adminGetAll: (params) => api.get('/admin/trips', { params }),
  create: (data) => api.post('/admin/trips', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, data) => api.post(`/admin/trips/${id}?_method=PUT`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/admin/trips/${id}`),
}

// ── Bookings ──────────────────────────────────────────────────
export const bookingsAPI = {
  getMyBookings: () => api.get('/bookings'),
  getOne: (id) => api.get(`/bookings/${id}`),
  create: (data) => api.post('/bookings', data),
  cancel: (id) => api.patch(`/bookings/${id}/cancel`),

  // Admin
  adminGetAll: (params) => api.get('/admin/bookings', { params }),
  updateStatus: (id, status) => api.patch(`/admin/bookings/${id}/status`, { status }),
}

// ── Favorites ─────────────────────────────────────────────────
export const favoritesAPI = {
  getAll: () => api.get('/favorites'),
  toggle: (tripId) => api.post(`/favorites/${tripId}`),
  check: (tripId) => api.get(`/favorites/${tripId}/check`),
}

// ── Contacts ──────────────────────────────────────────────────
export const contactsAPI = {
  send: (data) => api.post('/contacts', data),

  // Admin
  adminGetAll: (params) => api.get('/admin/contacts', { params }),
  markRead: (id) => api.patch(`/admin/contacts/${id}/read`),
}

// ── Admin ─────────────────────────────────────────────────────
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserRole: (id, role) => api.patch(`/admin/users/${id}/role`, { role }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
}