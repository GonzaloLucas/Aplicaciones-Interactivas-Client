import React from 'react';
import { CategoryItem } from '../CategoryItem/CategoryItem';
import './CategoryFilter.css';

export const CategoryList = ({ categories, selectedCategory, onCategoryChange }) => {
    return (
        <ul className="category-filter-list">
            {categories.map((cat) => {
                const isChecked = selectedCategory != null && Number(selectedCategory) === Number(cat.id);
                return (
                    <li key={cat.id} className="category-list-item">
                        <CategoryItem
                            category={cat}
                            isChecked={isChecked}
                            onChange={() => onCategoryChange(isChecked ? null : cat.id)}
                        />
                    </li>
                );
            })}
        </ul>
    );
};
