import { request } from "./api";

export const fetchAdvancedProducts = ({
  page = 1,
  size = 9,
  searchTerm,
  categoryId,
  priceRange,
  sortType,
} = {}) => {
  const params = new URLSearchParams({ page: Math.max(0, page - 1), size });

  const agregar = (clave, valor) => {
    if (valor !== undefined && valor !== null && valor !== "") {
      params.set(clave, valor);
    }
  };

  agregar("name", searchTerm);
  agregar("categoryId", categoryId);
  agregar("minPrice", priceRange?.min);
  agregar("maxPrice", priceRange?.max);
  agregar("sortType", sortType);

  return request(`/products/search/advanced?${params}`);
};
