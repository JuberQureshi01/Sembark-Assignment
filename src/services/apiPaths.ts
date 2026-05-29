export const API_PATHS = {
  PRODUCTS: "/products",
  CATEGORIES: "/categories",
  PRODUCT_BY_ID: (id: string | number) => `/products/${id}`,
};
