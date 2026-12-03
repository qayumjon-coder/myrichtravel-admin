const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const ADMIN_URL = `${API_URL}/admin`;

export function getToken() {
  return localStorage.getItem("mrt_admin_token");
}

export function setToken(token, admin) {
  localStorage.setItem("mrt_admin_token", token);
  if (admin) localStorage.setItem("mrt_admin_user", JSON.stringify(admin));
}

export function clearAuth() {
  localStorage.removeItem("mrt_admin_token");
  localStorage.removeItem("mrt_admin_user");
}

async function adminRequest(endpoint, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(!isFormData ? { "Content-Type": "application/json" } : {}),
    ...options.headers,
  };

  const res = await fetch(`${ADMIN_URL}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    clearAuth();
    window.location.href = "/login";
    throw new Error("Sessiya tugadi, qayta kiring");
  }

  if (!res.ok) {
    throw new Error(data.message || data.error || "Xatolik yuz berdi");
  }

  return data;
}

export const adminApi = {
  login: (login, password) =>
    adminRequest("/login", {
      method: "POST",
      body: JSON.stringify({ login, password }),
    }),

  uploadImages: async (files) => {
    const fd = new FormData();
    for (const file of files) {
      fd.append("images", file);
    }
    return adminRequest("/upload", {
      method: "POST",
      body: fd,
    });
  },

  // Destinations
  getDestinations: () => adminRequest("/destinations?all=true"),
  createDestination: (payload) =>
    adminRequest("/destinations", { method: "POST", body: JSON.stringify(payload) }),
  updateDestination: (id, payload) =>
    adminRequest(`/destinations/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteDestination: (id) => adminRequest(`/destinations/${id}`, { method: "DELETE" }),

  // Tours
  getTours: () => adminRequest("/tours?limit=100"),
  createTour: (payload) =>
    adminRequest("/tours", { method: "POST", body: JSON.stringify(payload) }),
  updateTour: (id, payload) =>
    adminRequest(`/tours/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteTour: (id) => adminRequest(`/tours/${id}`, { method: "DELETE" }),

  // Hotels
  getHotels: () => adminRequest("/hotels?all=true"),
  createHotel: (payload) =>
    adminRequest("/hotels", { method: "POST", body: JSON.stringify(payload) }),
  updateHotel: (id, payload) =>
    adminRequest(`/hotels/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteHotel: (id) => adminRequest(`/hotels/${id}`, { method: "DELETE" }),

  // Team
  getTeam: () => adminRequest("/team?all=true"),
  createTeam: (payload) =>
    adminRequest("/team", { method: "POST", body: JSON.stringify(payload) }),
  updateTeam: (id, payload) =>
    adminRequest(`/team/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteTeam: (id) => adminRequest(`/team/${id}`, { method: "DELETE" }),

  // Partners
  getPartners: () => adminRequest("/partners?all=true"),
  createPartner: (payload) =>
    adminRequest("/partners", { method: "POST", body: JSON.stringify(payload) }),
  updatePartner: (id, payload) =>
    adminRequest(`/partners/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deletePartner: (id) => adminRequest(`/partners/${id}`, { method: "DELETE" }),

  // Testimonials
  getTestimonials: () => adminRequest("/testimonials?all=true"),
  createTestimonial: (payload) =>
    adminRequest("/testimonials", { method: "POST", body: JSON.stringify(payload) }),
  updateTestimonial: (id, payload) =>
    adminRequest(`/testimonials/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteTestimonial: (id) => adminRequest(`/testimonials/${id}`, { method: "DELETE" }),

  // News
  getNews: () => adminRequest("/news?limit=50"),
  createNews: (payload) =>
    adminRequest("/news", { method: "POST", body: JSON.stringify(payload) }),
  updateNews: (id, payload) =>
    adminRequest(`/news/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteNews: (id) => adminRequest(`/news/${id}`, { method: "DELETE" }),

  // Gallery
  getGallery: () => adminRequest("/gallery?all=true"),
  createGallery: (payload) =>
    adminRequest("/gallery", { method: "POST", body: JSON.stringify(payload) }),
  deleteGallery: (id) => adminRequest(`/gallery/${id}`, { method: "DELETE" }),

  // Submissions (Bookings, Contacts, Vacancies)
  getBookings: () => adminRequest("/bookings?limit=50"),
  updateBooking: (id, payload) =>
    adminRequest(`/bookings/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteBooking: (id) => adminRequest(`/bookings/${id}`, { method: "DELETE" }),

  // Site Settings
  getSettings: () => adminRequest("/settings"),
  updateSettings: (payload) =>
    adminRequest("/settings", { method: "PUT", body: JSON.stringify(payload) }),

  getContacts: () => adminRequest("/contacts?limit=50"),
  deleteContact: (id) => adminRequest(`/contacts/${id}`, { method: "DELETE" }),

  getVacancies: () => adminRequest("/vacancies?limit=50"),
  deleteVacancy: (id) => adminRequest(`/vacancies/${id}`, { method: "DELETE" }),
};
