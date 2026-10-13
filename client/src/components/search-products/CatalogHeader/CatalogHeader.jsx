import React from 'react';
import './CatalogHeader.css';

export const CatalogHeader = ({ searchTerm }) => {
    return (
        <header className="catalog-header">
            <h1 className="catalog-title">
                {searchTerm ? `Resultados para: "${searchTerm}"` : 'Catálogo de productos'}
            </h1>
        </header>
    );
};