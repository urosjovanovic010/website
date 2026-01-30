'use client';

import { useCart } from '@/components/CartContext';

export default function AddToCart({ product }: { product: any }) {
    const { addItem } = useCart();

    return (
        <button
            onClick={() => addItem(product)}
            className="btn btn-primary btn-block"
            style={{ width: '100%', fontSize: '1.1rem' }}
        >
            Add to Cart
        </button>
    );
}
