import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://fakestoreapi.com',
})

// Request interceptor - auto token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor - global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    if (status === 401) {
      console.warn('Global 401 handler: Session expired')
      // TODO: redirect login
    } else if (status === 403) {
      console.warn('Global 403 handler: Forbidden')
    } else if (status >= 500) {
      console.error('Server error:', error.message)
    }
    return Promise.reject(error)
  }
)

// Service functions
export const apiService = {
  getProducts: () => api.get('/products'),
  getCategories: () => api.get('/products/categories'),
  getProduct: (id) => api.get(`/products/${id}`),
  getProductsByCategory: (category) => api.get(`/products/category/${category}`),
  getUser: (id) => api.get(`/users/${id}`),
  getCart: (userId) => api.get(`/carts/user/${userId}`),
  getCarts: () => api.get('/carts'),
  createCart: (data) => api.post('/carts', data),
  deleteCart: (id) => api.delete(`/carts/${id}`),
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  // Review endpoint – assuming post users for reviews
  submitReview: (data) => api.post('/users', data),

}

export default apiService

