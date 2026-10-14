import React from 'react';
import { CategoryFilter } from '../CategoryFilter/CategoryFilter';
import { PriceRangeFilter } from '../PriceRangeFilter/PriceRangeFilter';
import './FilterSidebar.css';

export const FilterSidebar = ({ selectedCategory, setSelectedCategory, setPriceRange, setCurrentPage }) => {
    return (
        <aside className="filter-sidebar">
            <h2 className="filter-title">Filtrar por</h2>
            <hr className="filter-separator" />

            <h3 className="filter-subtitle">Categorías</h3>
            <CategoryFilter
                selectedCategory={selectedCategory}
                setSelectedCategory={(id) => {
                    setSelectedCategory(id);
                    setCurrentPage(1); // Reiniciar a página 1 al filtrar
                }}
            />

            <hr className="filter-separator" />

            <h3 className="filter-subtitle">Rango de precio</h3>
            <PriceRangeFilter
                setPriceRange={(range) => {
                    setPriceRange(range);
                    setCurrentPage(1);
                }}
            />
        </aside>
    );
};