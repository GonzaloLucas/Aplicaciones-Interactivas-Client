import { request } from "./api";

export function getProducts() {
  return request("/products").then((page) => page.content || []);
}

export function getProduct(productId) {
  return request(`/products/${productId}`);
}

export function saveProduct(productId, fields, files) {
  const body = new FormData();
  ["name", "description", "price", "stock", "categoryId"].forEach((key) =>
    body.append(key, fields[key])
  );
  files.forEach((file) => body.append("files", file));
  return request(productId ? `/products/${productId}` : "/products", {
    method: productId ? "PUT" : "POST",
    body,
  });
}

export function applyDiscount(productId, percentage) {
  return request(`/products/${productId}/discount`, {
    method: "PUT",
    body: JSON.stringify({ discountPercentage: Number(percentage) }),
  });
}

export function deleteProduct(id) {
  return request(`/products/${id}`, { method: "DELETE" });
}

export function deleteProductImage(productId, imageId) {
  return request(`/products/${productId}/images/${imageId}`, {
    method: "DELETE",
  });
}

export function getProductsByCategory(categoryId, { page = 0, size = 10 } = {}) {
  return request(
    `/products/search/category/${categoryId}?${new URLSearchParams({ page, size })}`
  );
}
