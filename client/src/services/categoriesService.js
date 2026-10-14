import { request } from "./api";

export function getCategories() {
  return request("/categories").then((page) => page.content || []);
}

export function saveCategory(categoryId, fields) {
  return request(categoryId ? `/categories/${categoryId}` : "/categories", {
    method: categoryId ? "PUT" : "POST",
    body: JSON.stringify(fields),
  });
}

export function deleteCategory(id) {
  return request(`/categories/${id}`, { method: "DELETE" });
}
