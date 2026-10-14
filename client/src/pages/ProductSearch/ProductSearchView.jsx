import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CatalogHeader } from '../../components/search-products/CatalogHeader/CatalogHeader';
import { FilterSidebar } from '../../components/search-products/FilterSidebar/FilterSidebar';
import { ProductCatalog } from '../../components/search-products/ProductCatalog/ProductCatalog';
import './ProductSearchView.css';

export const ProductSearchView = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [currentPage, setCurrentPage] = useState(1);


    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const location = useLocation();
    const searchTerm = location.state?.searchTerm || '';

    return (
        <div className="product-search-view">
            <CatalogHeader searchTerm={searchTerm} />

            <div className="search-layout">

                <div className={`sidebar-wrapper ${isSidebarOpen ? 'open' : 'closed'}`}>
                    <div className="sidebar-container">
                        <FilterSidebar
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                            setPriceRange={setPriceRange}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>

                    <button
                        type="button"
                        className="toggle-sidebar-btn"
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        title={isSidebarOpen ? "Ocultar filtros" : "Mostrar filtros"}
                    >
                        {isSidebarOpen ? '◀' : '▶'}
                    </button>
                </div>

                <ProductCatalog
                    selectedCategory={selectedCategory}
                    priceRange={priceRange}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    searchTerm={searchTerm}
                />
            </div>
        </div>
    );
};