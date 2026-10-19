import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base64ToImageSrc } from '../../../utils/imagen';
import { formatearPrecio } from '../../../utils/precio';
import './ProductCard.css';

export const ProductCard = ({ product }) => {
    const imgSrc = base64ToImageSrc(product.portadaBase64);

    // Si finalPrice es null, usamos 'price'. Si ambos fallan, usamos 0.
    const finalPrice = product.finalPrice || product.price || 0;
    const originalPrice = product.price || 0;
    const discount = product.discountPercentage || 0;

    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/product-detail/${product.id}`);
    };

    return (
        <article className="catalog-product-card">
            <Link to={`/product-detail/${product.id}`} className="card-img-link">
                {imgSrc && <img src={imgSrc} alt={product.name} />}
            </Link>

            <div className="card-info">
                <Link to={`/product-detail/${product.id}`} className="card-title">
                    <h3>{product.name}</h3>
                </Link>

                <div className="card-prices">
                    <span className="final-price">{formatearPrecio(finalPrice)}</span>
                    {/* Solo mostramos el precio tachado si hay un descuento real mayor a 0 */}
                    {discount > 0 && (
                        <s className="old-price">{formatearPrecio(originalPrice)}</s>
                    )}
                </div>

                <button onClick={handleClick} className="btn-add-cart">ver más</button>
            </div>
        </article>
    );
};