import React, { useState, useEffect } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { SearchPagination } from '../SearchPagination/SearchPagination';
import { SortDropdown } from '../SortDropdown/SortDropdown';
import './ProductCatalog.css';

export const ProductCatalog = ({ selectedCategory, priceRange, currentPage, setCurrentPage, searchTerm }) => {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentSort, setCurrentSort] = useState('');
    const itemsPerPage = 9;

    useEffect(() => {

        const baseUrl = 'http://localhost:4002/products/search/advanced';
        let url = `${baseUrl}?page=${currentPage - 1}&size=${itemsPerPage}`;

        // Agregamos los parámetros dinámicamente solo si el usuario los seleccionó
        if (searchTerm) {
            url += `&name=${encodeURIComponent(searchTerm)}`;
        }
        if (selectedCategory) {
            url += `&categoryId=${selectedCategory}`;
        }
        if (priceRange.min !== '') {
            url += `&minPrice=${priceRange.min}`;
        }
        if (priceRange.max !== '') {
            url += `&maxPrice=${priceRange.max}`;
        }
        if (currentSort) {
            url += `&sortType=${currentSort}`;
        }


        fetch(url)
            .then((response) => response.json()) // Parseamos la respuesta a JSON
            .then((data) => {
                setProducts(data.content || []);
                setTotalPages(data.totalPages || 1);
            })
            .catch((error) => console.error('Error al cargar productos', error));

    }, [selectedCategory, priceRange, currentPage, currentSort, searchTerm]);

    return (
        <section className="product-catalog-section">
            <SortDropdown
                currentSort={currentSort}
                onSortChange={(sortId) => {
                    setCurrentSort(sortId);
                    setCurrentPage(1); // Siempre volvemos a la página 1 al ordenar
                }}
            />

            <div className="product-grid">
                {products.length === 0 ? (
                    <p className="catalog-empty-msg">No se encontraron productos con estos filtros.</p>
                ) : (
                    products.map((prod) => (
                        <ProductCard key={prod.id} product={prod} />
                    ))
                )}
            </div>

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