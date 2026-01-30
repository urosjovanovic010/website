'use client';

import { useCart } from '@/components/CartContext';
import styles from './cart.module.css';
import Link from 'next/link';

export default function CartPage() {
    const { items, removeItem, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '1rem' }}>Your cart is empty</h1>
                <p style={{ marginBottom: '2rem', color: '#666' }}>Looks like you haven't added any gear yet.</p>
                <Link href="/shop" className="btn btn-primary">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Shopping Cart</h1>

            <div className={styles.grid}>
                <div className={styles.items}>
                    {items.map((item) => (
                        <div key={item.id} className={styles.item}>
                            <div className={styles.itemImage}>
                                <img
                                    src={item.image || '/images/placeholder.jpg'}
                                    alt={item.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                />
                            </div>
                            <div className={styles.itemDetails}>
                                <Link href={`/product/${item.slug}`} className={styles.itemName}>
                                    {item.name}
                                </Link>
                                <div className={styles.itemPrice}>${item.price.toFixed(2)}</div>
                                <div className={styles.itemMeta}>
                                    Qty: {item.quantity}
                                </div>
                            </div>
                            <button
                                onClick={() => removeItem(item.id)}
                                className={styles.removeBtn}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                <div className={styles.summary}>
                    <h2 className={styles.summaryTitle}>Order Summary</h2>

                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <Link href="/checkout" className="btn btn-primary btn-block" style={{ width: '100%', textAlign: 'center' }}>
                        Proceed to Checkout
                    </Link>

                    <button
                        onClick={() => clearCart()}
                        className="btn btn-outline btn-block"
                        style={{ width: '100%', marginTop: '1rem' }}
                    >
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
