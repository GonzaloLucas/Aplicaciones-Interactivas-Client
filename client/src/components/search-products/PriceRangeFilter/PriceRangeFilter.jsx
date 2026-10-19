import React, { useState } from 'react';
import './PriceRangeFilter.css';

export const PriceRangeFilter = ({ setPriceRange }) => {
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');

    const handleFilter = (e) => {
        e.preventDefault();
        const finalMin = min === '' ? 0 : Number(min);
        const finalMax = max === '' ? 9999999999 : Number(max);

        setPriceRange({ min: finalMin, max: finalMax });
    };

    const handleClear = () => {
        setMin('');
        setMax('');
        setPriceRange({ min: '', max: '' });
    };

    return (
        <form className="price-range-form" onSubmit={handleFilter}>
            <div className="price-inputs">
                <input
                    type="number"
                    placeholder="Mín"
                    aria-label="Precio mínimo"
                    value={min}
                    onChange={(e) => setMin(e.target.value)}
                    className="price-input"
                />
                <span aria-hidden="true">-</span>
                <input
                    type="number"
                    placeholder="Máx"
                    aria-label="Precio máximo"
                    value={max}
                    onChange={(e) => setMax(e.target.value)}
                    className="price-input"
                />
            </div>
            <button type="submit" className="btn-filter">Filtrar</button>

            {(min !== '' || max !== '') && (
                <button type="button" onClick={handleClear} className="btn-clear-filter">
                    Limpiar rango
                </button>
            )}
        </form>
    );
};