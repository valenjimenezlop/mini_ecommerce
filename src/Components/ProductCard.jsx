import React from 'react'

export const ProductCard = ({ product }) => {
    const finalPrice = product.price - (product.price * product.discountPercentage / 100)

    return (
        <article className="card">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
            <p style={{ textDecoration: 'line-through', color: '#999' }}>
                Original: ${product.price}
            </p>
            {product.discountPercentage > 0 && (
                <>
                    <p style={{ color: 'green', fontWeight: 'bold' }}>
                        Oferta: ${finalPrice.toFixed(2)}
                    </p>

                    <span>
                        -{product.discountPercentage}%
                    </span>
                </>
            )}
            <p>Rating: {'⭐'.repeat(Math.round(product.rating))}</p>
        </article>
    )
}
