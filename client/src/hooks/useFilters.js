import { useState } from "react";

export default function useFilters(initialFilters) {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);

  function changeFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  }

  return { filters, page, setPage, changeFilter };
}
