'use client';

import { useState } from 'react';
import { useCart } from '@/components/CartContext';
import styles from './checkout.module.css';

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // TODO: Send data to /api/checkout when DB is ready
        console.log('Order submitted for:', items);

        setSuccess(true);
        clearCart();
        setIsSubmitting(false);
    };

    if (success) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h1 style={{ color: 'green', marginBottom: '1rem' }}>Order Placed Successfully!</h1>
                <p style={{ marginBottom: '2rem' }}>Thank you for your order. We have sent a confirmation email.</p>
                <a href="/" className="btn btn-primary">Return Home</a>
            </div>
        );
    }

    if (items.length === 0) {
        return <div className="container" style={{ padding: '2rem' }}>Target Cart is empty.</div>;
    }

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Checkout</h1>

            <div className={styles.grid}>
                <div className={styles.formSection}>
                    <h2>Shipping Information</h2>
                    <form id="checkout-form" onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formRow}>
                            <div className={styles.inputGroup}>
                                <label>First Name</label>
                                <input required type="text" placeholder="John" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Last Name</label>
                                <input required type="text" placeholder="Doe" />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Email Address</label>
                            <input required type="email" placeholder="john@example.com" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Phone Number</label>
                            <input required type="tel" placeholder="+1 234 567 8900" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Address</label>
                            <input required type="text" placeholder="123 Bike Lane" />
                        </div>

                        <div className={styles.formRow}>
                            <div className={styles.inputGroup}>
                                <label>City</label>
                                <input required type="text" placeholder="New York" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Zip Code</label>
                                <input required type="text" placeholder="10001" />
                            </div>
                        </div>

                        <div className={styles.paymentNote}>
                            <h3>Payment Method</h3>
                            <p>Cash on Delivery / Bank Transfer (Invoice will be emailed)</p>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting} style={{ width: '100%', marginTop: '1rem' }}>
                            {isSubmitting ? 'Processing...' : `Place Order ($${cartTotal.toFixed(2)})`}
                        </button>
                    </form>
                </div>

                <div className={styles.summarySection}>
                    <h2>Your Order</h2>
                    <div className={styles.orderItems}>
                        {items.map(item => (
                            <div key={item.id} className={styles.orderItem}>
                                <span>{item.name} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className={styles.orderTotal}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
