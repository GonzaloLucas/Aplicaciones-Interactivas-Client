import React from 'react';
import './CategoryItem.css';

export const CategoryItem = ({ category, isChecked, onChange }) => {
    return (
        <label className="category-item">
            <input
                type="checkbox"
                checked={isChecked}
                onChange={onChange}
                className="category-checkbox"
            />
            <span className="category-name">{category.name}</span>
        </label>
    );
};