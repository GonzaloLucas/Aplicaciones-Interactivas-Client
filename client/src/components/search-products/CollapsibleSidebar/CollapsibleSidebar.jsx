import React, { useState } from 'react';
import './CollapsibleSidebar.css';

export const CollapsibleSidebar = ({ children }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className={`sidebar-wrapper ${isOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-container">
                {children}
            </div>

            <button
                type="button"
                className="toggle-sidebar-btn"
                onClick={() => setIsOpen(!isOpen)}
                title={isOpen ? "Ocultar filtros" : "Mostrar filtros"}
            >
                {isOpen ? '◀' : '▶'}
            </button>
        </div>
    );
};
