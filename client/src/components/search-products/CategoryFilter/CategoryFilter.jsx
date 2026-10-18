import React, { useState, useEffect } from 'react';
import { CategoryItem } from '../CategoryItem/CategoryItem';
import { URL_CATEGORIES } from '../../../utils/endpoints';
import './CategoryFilter.css';

export const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {

        fetch(URL_CATEGORIES)
            .then((response) => response.json())
            .then((data) => setCategories(data.content || data))
            .catch((error) => console.error('Error al cargar categorías', error));
    }, []);

    return (
        <div className="category-filter-list">
            {categories.map((cat) => (
                <CategoryItem
                    key={cat.id}
                    category={cat}
                    isChecked={selectedCategory != null && Number(selectedCategory) === Number(cat.id)}
                    onChange={() => setSelectedCategory(selectedCategory != null && Number(selectedCategory) === Number(cat.id) ? null : cat.id)}
                />
            ))}
        </div>
    );
};