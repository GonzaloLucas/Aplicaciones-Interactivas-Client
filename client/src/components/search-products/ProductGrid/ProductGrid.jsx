import React from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import './ProductGrid.css';

export const ProductGrid = ({ products = [], isLoading }) => {
    if (isLoading) {
        return <p className="catalog-loading-msg">Cargando productos...</p>;
    }

    if (products.length === 0) {
        return <p className="catalog-empty-msg">No se encontraron productos con estos filtros.</p>;
    }

    return (
        <div className="product-grid">
            {products.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
            ))}
        </div>
    );
};
