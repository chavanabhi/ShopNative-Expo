 export const BASE_URL = 'https://your-api-domain.com/api';
// 👆 Replace with your actual backend URL later

export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',

  // Products
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,

  // Categories
  CATEGORIES: '/categories',

  // Cart
  CART: '/cart',

  // Orders
  ORDERS: '/orders',
  MY_ORDERS: '/orders/me',

  // User
  ME: '/users/me',
};