import React, { useState } from 'react';
import { CatalogHeader } from '../../components/search-products/CatalogHeader/CatalogHeader';
import { FilterSidebar } from '../../components/search-products/FilterSidebar/FilterSidebar';
import { ProductCatalog } from '../../components/search-products/ProductCatalog/ProductCatalog';
import './ProductSearchView.css';

export const ProductSearchView = () => {
    // Estados compartidos entre los filtros y el catálogo
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <div className="product-search-view">
            <CatalogHeader />
            <div className="search-layout">
                <FilterSidebar
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    setPriceRange={setPriceRange}
                    setCurrentPage={setCurrentPage}
                />
                <ProductCatalog
                    selectedCategory={selectedCategory}
                    priceRange={priceRange}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                />
            </div>
        </div>
    );
};