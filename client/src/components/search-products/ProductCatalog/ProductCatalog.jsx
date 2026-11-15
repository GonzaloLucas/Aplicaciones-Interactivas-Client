import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { SearchPagination } from '../SearchPagination/SearchPagination';
import { SortDropdown } from '../SortDropdown/SortDropdown';
import { fetchAdvancedProducts } from '../../../redux/productsSlice';
import './ProductCatalog.css';

export const ProductCatalog = ({ selectedCategory, priceRange, currentPage, setCurrentPage, searchTerm }) => {
    const { catalog, loading } = useSelector((state) => state.products);
    const dispatch = useDispatch();
    const [currentSort, setCurrentSort] = useState('');
    const itemsPerPage = 9;

    useEffect(() => {
        dispatch(
            fetchAdvancedProducts({
                page: currentPage,
                size: itemsPerPage,
                searchTerm,
                categoryId: selectedCategory,
                priceRange,
                sortType: currentSort,
            })
        );
    }, [dispatch, selectedCategory, priceRange, currentPage, currentSort, searchTerm]);

    const handleSortChange = (sortId) => {
        setCurrentSort(sortId);
        setCurrentPage(1); // Siempre volvemos a la página 1 al ordenar
    };

    return (
        <section className="product-catalog-section">
            <SortDropdown
                currentSort={currentSort}
                onSortChange={handleSortChange}
            />

            <ProductGrid products={catalog.items} isLoading={loading} />

            {catalog.totalPages > 1 && (
                <SearchPagination
                    currentPage={currentPage}
                    totalPages={catalog.totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </section>
    );
};