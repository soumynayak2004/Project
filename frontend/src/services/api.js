
const API_BASE_URL = "https://kabbad-backend.onrender.com/api";

// ======================================
// COMMON API REQUEST FUNCTION
// ======================================

async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// ======================================
// AUTHENTICATION APIs
// ======================================

// Register customer
export function registerUser(userData) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}

// Login customer
export function loginUser(email, password) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// Get logged-in customer
export function getCurrentUser() {
  return apiRequest("/auth/me");
}

// Logout customer
export function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// ======================================
// DASHBOARD APIs
// ======================================

export function getDashboardData() {
  return apiRequest("/dashboard");
}

// ======================================
// COLLECTORS APIs
// ======================================

export function getCollectors() {
  return apiRequest("/collectors");
}

export function getCollectorById(id) {
  return apiRequest(`/collectors/${id}`);
}

// ======================================
// PROFILE APIs
// ======================================

export function getProfile() {
  return apiRequest("/profile");
}

export function updateProfile(userData) {
  return apiRequest("/profile", {
    method: "PUT",
    body: JSON.stringify(userData),
  });
}

// ======================================
// SCRAP PRICE APIs
// ======================================

export function getScrapPrices() {
  return apiRequest("/scrapprices");
}

export function getScrapPriceById(id) {
  return apiRequest(`/scrapprices/${id}`);
}

// ======================================
// RECYCLING CENTER APIs
// ======================================

export function getRecyclingCenters() {
  return apiRequest("/recyclingcenters");
}

export function getRecyclingCenterById(id) {
  return apiRequest(`/recyclingcenters/${id}`);
}

// ======================================
// ECO TRACKER APIs
// ======================================

export function getEcoTracker() {
  return apiRequest("/ecotracker");
}

// ======================================
// WASTE SCANNER APIs
// ======================================

export function scanWaste(wasteData) {
  return apiRequest("/waste/scan", {
    method: "POST",
    body: JSON.stringify(wasteData),
  });
}

// ======================================
// VALUE ESTIMATOR APIs
// ======================================

export function estimateWasteValue(wasteData) {
  return apiRequest("/waste/estimate", {
    method: "POST",
    body: JSON.stringify(wasteData),
  });
}

// ======================================
// ORDER APIs
// ======================================

export function createOrder(orderData) {
  return apiRequest("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}

export function getMyOrders() {
  return apiRequest("/orders/my-orders");
}

export function getOrderById(id) {
  return apiRequest(`/orders/${id}`);
}

// ======================================
// DISPOSAL GUIDE APIs
// ======================================

export function getDisposalGuides() {
  return apiRequest("/disposalguide");
}

// ======================================
// UPCYCLING GUIDE APIs
// ======================================

export function getUpcyclingGuides() {
  return apiRequest("/upcyclingguide");
}

// ======================================
// DEFAULT EXPORT
// ======================================

export default apiRequest;
