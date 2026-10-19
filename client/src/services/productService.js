import { getJson } from '../utils/api';
import { URL_PRODUCTS_SEARCH_ADVANCED } from '../utils/endpoints';

export const fetchAdvancedProducts = ({
  page = 1,
  size = 9,
  searchTerm,
  categoryId,
  priceRange,
  sortType,
} = {}) => {
  const params = {
    page: Math.max(0, page - 1),
    size,
  };

  if (searchTerm) {
    params.name = searchTerm;
  }

  if (categoryId !== null && categoryId !== undefined && categoryId !== '') {
    params.categoryId = categoryId;
  }

  if (priceRange?.min !== undefined && priceRange?.min !== null && priceRange?.min !== '') {
    params.minPrice = priceRange.min;
  }

  if (priceRange?.max !== undefined && priceRange?.max !== null && priceRange?.max !== '') {
    params.maxPrice = priceRange.max;
  }

  if (sortType) {
    params.sortType = sortType;
  }

  return getJson(URL_PRODUCTS_SEARCH_ADVANCED, { params });
};
