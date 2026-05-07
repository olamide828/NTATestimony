import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'https://ntabackend-c5ks.onrender.com/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
})

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tp_admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('tp_admin_token')
      localStorage.removeItem('tp_admin')
      window.location.href = '/admin/login'
    }
    return Promise.reject(err)
  }
)

// ── Public ────────────────────────────────────────────────
export const getEvents = (params) => api.get('/events', { params })
export const getEvent = (id) => api.get(`/events/${id}`)
export const registerForEvent = (id, data) => api.post(`/events/${id}/register`, data)

export const getHighlights = () => api.get('/highlights')
export const getHighlight = (id) => api.get(`/highlights/${id}`)

// ── Admin Auth ────────────────────────────────────────────
export const adminLogin = (data) => api.post('/admin/login', data)
export const getAdminMe = () => api.get('/admin/me')

// ── Admin Events ──────────────────────────────────────────
export const adminGetEvents = (params) => api.get('/admin/events', { params })
export const adminCreateEvent = (data) => api.post('/admin/events', data, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const adminUpdateEvent = (id, data) => api.put(`/admin/events/${id}`, data, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const adminDeleteEvent = (id) => api.delete(`/admin/events/${id}`)

// ── Admin Registrations ───────────────────────────────────
export const adminGetRegistrations = (eventId) => api.get(`/admin/registrations/${eventId}`)
export const adminAllRegistrations = () => api.get('/admin/registrations')
export const adminUpdateRegistrationStatus = (id, status) => api.patch(`/admin/registrations/${id}/status`, { status })

// ── Admin Highlights ──────────────────────────────────────
export const adminGetHighlights = () => api.get('/admin/highlights')
export const adminCreateHighlight = (formData) => api.post('/admin/highlights', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const adminDeleteHighlight = (id) => api.delete(`/admin/highlights/${id}`)

// ── Admin Dashboard ───────────────────────────────────────
export const getDashboard = () => api.get('/admin/dashboard')

export default api