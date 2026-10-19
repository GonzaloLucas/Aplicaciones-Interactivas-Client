import React, { useState, useEffect } from 'react';
import { CategoryList } from './CategoryList';
import { getCategories } from '../../../services/categoriesService';
import './CategoryFilter.css';

export const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
    getCategories()
        .then(setCategories)
        .catch((error) => console.error('Error al cargar categorías', error))
        .finally(() => setIsLoading(false));
    }, []);

    if (isLoading) {
        return <p className="category-name">Cargando categorías...</p>;
    }

    return (
        <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
        />
    );
};