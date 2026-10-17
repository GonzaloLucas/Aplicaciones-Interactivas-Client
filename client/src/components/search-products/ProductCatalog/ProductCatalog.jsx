import React, { useState, useEffect } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { SearchPagination } from '../SearchPagination/SearchPagination';
import { SortDropdown } from '../SortDropdown/SortDropdown';
import {
    URL_PRODUCTS,
    URL_PRODUCTS_BY_CATEGORY,
    URL_PRODUCTS_SEARCH_PRICE_RANGE,
    URL_PRODUCTS_SEARCH_NAME
} from '../../../utils/endpoints';
import './ProductCatalog.css';

export const ProductCatalog = ({ selectedCategory, priceRange, currentPage, setCurrentPage, searchTerm }) => {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentSort, setCurrentSort] = useState('');
    const itemsPerPage = 9;

    useEffect(() => {
        // 1. Prioridad para el fetch: Nombre > Categoría > Precio
        let url = `${URL_PRODUCTS}?page=${currentPage - 1}&size=${itemsPerPage}`;

        if (searchTerm) {
            url = `${URL_PRODUCTS_SEARCH_NAME}?name=${searchTerm}&page=${currentPage - 1}&size=${itemsPerPage}`;
        } else if (selectedCategory) {
            url = `${URL_PRODUCTS_BY_CATEGORY(selectedCategory)}?page=${currentPage - 1}&size=${itemsPerPage}`;
        } else if (priceRange.min !== '' && priceRange.max !== '') {
            url = `${URL_PRODUCTS_SEARCH_PRICE_RANGE}?minPrice=${priceRange.min}&maxPrice=${priceRange.max}&page=${currentPage - 1}&size=${itemsPerPage}`;
        }

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                let fetchedProducts = data.content || [];

                // 2. Filtro Local Cruzado: Categoría (ahora usando la coincidencia exacta de ID)
                if (searchTerm && selectedCategory) {
                    fetchedProducts = fetchedProducts.filter((prod) => Number(prod.categoryId) === Number(selectedCategory));
                }

                // 3. Filtro Local Cruzado: Precio
                if ((searchTerm || selectedCategory) && priceRange.min !== '' && priceRange.max !== '') {
                    fetchedProducts = fetchedProducts.filter((prod) => {
                        const precioActual = prod.finalPrice || prod.price || 0;
                        return precioActual >= priceRange.min && precioActual <= priceRange.max;
                    });
                }

                // 4. Ordenamiento Local
                if (currentSort === 'price_asc') {
                    fetchedProducts.sort((a, b) => (a.finalPrice || a.price || 0) - (b.finalPrice || b.price || 0));
                } else if (currentSort === 'price_desc') {
                    fetchedProducts.sort((a, b) => (b.finalPrice || b.price || 0) - (a.finalPrice || a.price || 0));
                } else if (currentSort === 'name_asc') {
                    fetchedProducts.sort((a, b) => a.name.localeCompare(b.name));
                }

                setProducts(fetchedProducts);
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
                    setCurrentPage(1);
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