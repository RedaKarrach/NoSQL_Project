import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

// Product API
export const productAPI = {
  getAll: (params) => axios.get(`${API_URL}/products`, { params }),
  getById: (id) => axios.get(`${API_URL}/products/${id}`),
  create: (data) => axios.post(`${API_URL}/products`, data),
  update: (id, data) => axios.put(`${API_URL}/products/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/products/${id}`),
  getFeatured: () => axios.get(`${API_URL}/products/featured/list`)
};

// Cart API
export const cartAPI = {
  get: (userId) => axios.get(`${API_URL}/cart/${userId}`),
  addItem: (userId, data) => axios.post(`${API_URL}/cart/${userId}/items`, data),
  updateItem: (userId, itemId, data) => axios.put(`${API_URL}/cart/${userId}/items/${itemId}`, data),
  removeItem: (userId, itemId) => axios.delete(`${API_URL}/cart/${userId}/items/${itemId}`),
  clear: (userId) => axios.delete(`${API_URL}/cart/${userId}`)
};

// Order API
export const orderAPI = {
  create: (data) => axios.post(`${API_URL}/orders`, data),
  getAll: () => axios.get(`${API_URL}/orders`),
  getUserOrders: (userId) => axios.get(`${API_URL}/orders/user/${userId}`),
  getById: (id) => axios.get(`${API_URL}/orders/${id}`),
  updateStatus: (id, data) => axios.put(`${API_URL}/orders/${id}/status`, data)
};

// User API
export const userAPI = {
  create: (data) => axios.post(`${API_URL}/users`, data),
  getAll: () => axios.get(`${API_URL}/users`),
  getById: (id) => axios.get(`${API_URL}/users/${id}`),
  update: (id, data) => axios.put(`${API_URL}/users/${id}`, data),
  addAddress: (id, data) => axios.post(`${API_URL}/users/${id}/addresses`, data)
};

// Auth API
export const authAPI = {
  register: (name, email, password) => axios.post(`${API_URL}/auth/register`, { name, email, password }),
  login: (email, password) => axios.post(`${API_URL}/auth/login`, { email, password }),
  getMe: (userId) => axios.get(`${API_URL}/auth/me/${userId}`)
};

// Review API
export const reviewAPI = {
  getProductReviews: (productId) => axios.get(`${API_URL}/reviews/product/${productId}`),
  create: (data) => axios.post(`${API_URL}/reviews`, data)
};

// Wishlist API
export const wishlistAPI = {
  get: (userId) => axios.get(`${API_URL}/wishlist/${userId}`),
  addItem: (userId, productId) => axios.post(`${API_URL}/wishlist/${userId}/items`, { productId }),
  removeItem: (userId, itemId) => axios.delete(`${API_URL}/wishlist/${userId}/items/${itemId}`)
};
