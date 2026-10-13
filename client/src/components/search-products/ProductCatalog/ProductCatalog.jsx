import React, { useState, useEffect } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { SearchPagination } from '../SearchPagination/SearchPagination';
import {
    URL_PRODUCTS,
    URL_PRODUCTS_BY_CATEGORY,
    URL_PRODUCTS_SEARCH_PRICE_RANGE
} from '../../../utils/endpoints';
import './ProductCatalog.css';

export const ProductCatalog = ({ selectedCategory, priceRange, currentPage, setCurrentPage }) => {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        let url = `${URL_PRODUCTS}?page=${currentPage - 1}&size=${itemsPerPage}`;

        // 1. ¿A qué endpoint le pegamos?
        if (selectedCategory) {
            url = `${URL_PRODUCTS_BY_CATEGORY(selectedCategory)}?page=${currentPage - 1}&size=${itemsPerPage}`;
        } else if (priceRange.min !== '' && priceRange.max !== '') {
            url = `${URL_PRODUCTS_SEARCH_PRICE_RANGE}?minPrice=${priceRange.min}&maxPrice=${priceRange.max}&page=${currentPage - 1}&size=${itemsPerPage}`;
        }

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                let fetchedProducts = data.content || [];

                // 2. EL CRUCE DE FILTROS (Solución Frontend)
                // Si pegamos al endpoint de categoría PERO también tenemos un rango de precio activo,
                // filtramos localmente el array antes de mostrarlo en pantalla.
                if (selectedCategory && priceRange.min !== '' && priceRange.max !== '') {
                    fetchedProducts = fetchedProducts.filter((prod) => {
                        const precioActual = prod.finalPrice || prod.price || 0;
                        return precioActual >= priceRange.min && precioActual <= priceRange.max;
                    });
                }

                setProducts(fetchedProducts);
                setTotalPages(data.totalPages || 1);
            })
            .catch((error) => console.error('Error al cargar productos', error));
    }, [selectedCategory, priceRange, currentPage]);

    return (
        <section className="product-catalog-section">
            <div className="product-grid">
                {products.length === 0 ? (
                    <p style={{ color: '#7c8870', fontSize: '1.1em' }}>No se encontraron productos con estos filtros.</p>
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