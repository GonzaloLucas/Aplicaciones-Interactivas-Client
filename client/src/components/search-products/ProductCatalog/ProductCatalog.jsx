import React, { useState, useEffect } from 'react';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { SearchPagination } from '../SearchPagination/SearchPagination';
import { SortDropdown } from '../SortDropdown/SortDropdown';
import { fetchAdvancedProducts } from '../../../services/productService';
import './ProductCatalog.css';

export const ProductCatalog = ({ selectedCategory, priceRange, currentPage, setCurrentPage, searchTerm }) => {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentSort, setCurrentSort] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const itemsPerPage = 9;

    useEffect(() => {
        setIsLoading(true);

        fetchAdvancedProducts({
            page: currentPage,
            size: itemsPerPage,
            searchTerm,
            categoryId: selectedCategory,
            priceRange,
            sortType: currentSort,
        })
            .then((data) => {
                setProducts(data.content || []);
                setTotalPages(data.totalPages || 1);
            })
            .catch((error) => console.error('Error al cargar productos', error))
            .finally(() => setIsLoading(false));

    }, [selectedCategory, priceRange, currentPage, currentSort, searchTerm]);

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

            <ProductGrid products={products} isLoading={isLoading} />

            {totalPages > 1 && (
                <SearchPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </section>
    );
};