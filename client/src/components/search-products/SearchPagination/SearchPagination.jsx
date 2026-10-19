import React from 'react';
import { getPageNumbers } from '../../../utils/pagination';
import './SearchPagination.css';

export const SearchPagination = ({ currentPage, totalPages, onPageChange }) => {
    const pageNumbers = getPageNumbers(currentPage, totalPages);

    return (
        <nav className="search-pagination" aria-label="Paginación de catálogo">
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Anterior
            </button>

            <div className="page-numbers">
                {pageNumbers.map((item, index) => (
                    <span
                        key={index}
                        className={`page-item ${item === currentPage ? 'active' : ''} ${item === '...' ? 'dots' : 'clickable'}`}
                        onClick={() => typeof item === 'number' && onPageChange(item)}
                    >
                        {item}
                    </span>
                ))}
            </div>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Siguiente
            </button>
        </nav>
    );
};