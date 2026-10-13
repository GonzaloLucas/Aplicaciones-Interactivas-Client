import React, { useState } from 'react';
import './SortDropdown.css';

export const SortDropdown = ({ currentSort, onSortChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Solo las 3 opciones requeridas
    const sortOptions = [
        { id: 'price_asc', label: 'Precio: Menor a Mayor' },
        { id: 'price_desc', label: 'Precio: Mayor a Menor' },
        { id: 'name_asc', label: 'Nombre: A - Z' }
    ];

    const selectedLabel = sortOptions.find(opt => opt.id === currentSort)?.label || 'Ordenar por';

    const handleOptionClick = (sortId) => {
        onSortChange(sortId);
        setIsOpen(false);
    };

    return (
        <div className="sort-dropdown-container">
            <span className="sort-label">Ordenar por</span>
            <div className="sort-dropdown">
                <button
                    className={`sort-button ${isOpen ? 'open' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                >
                    {selectedLabel}
                    <span className="sort-arrow">▼</span>
                </button>

                {isOpen && (
                    <>
                        {/* Overlay invisible que ocupa toda la pantalla para capturar el clic afuera */}
                        <div className="sort-overlay" onClick={() => setIsOpen(false)}></div>

                        <ul className="sort-menu">
                            {sortOptions.map((option) => (
                                <li
                                    key={option.id}
                                    className={`sort-item ${currentSort === option.id ? 'active' : ''}`}
                                    onClick={() => handleOptionClick(option.id)}
                                >
                                    {option.label}
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
};