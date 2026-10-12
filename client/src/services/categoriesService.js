import { request } from "./api";

export async function getCategories() {
  const page = await request("/categories");
  return page.content || [];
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
