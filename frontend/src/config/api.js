export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_PRODUCTS: () => API_BASE_URL + "/api/products",
  GET_PRODUCTS_ID: (id) => API_BASE_URL + "/api/products/" + id + "",
  GET_CATEGORIES: () => API_BASE_URL + "/api/categories",
  GET_CART: () => API_BASE_URL + "/api/cart",
  POST_CART: () => API_BASE_URL + "/api/cart",
  PUT_CART_PRODUCT_ID: (product_id) => API_BASE_URL + "/api/cart/" + product_id + "",
  DELETE_CART_PRODUCT_ID: (product_id) => API_BASE_URL + "/api/cart/" + product_id + "",
  POST_ORDERS: () => API_BASE_URL + "/api/orders",
  POST_CONTACT: () => API_BASE_URL + "/api/contact"
};
