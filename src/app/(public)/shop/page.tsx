import Link from 'next/link';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import styles from './shop.module.css';

export default function ShopPage() {
    return (
        <div className={`container ${styles.container}`}>
            {/* Sidebar Filters */}
            <aside className={styles.filters}>
                <div className={styles.filterGroup}>
                    <span className={styles.filterTitle}>Category</span>
                    <div className={styles.filterList}>
                        {['Cockpit', 'Drivetrain', 'Wheels & Tires', 'Components'].map(cat => (
                            <label key={cat} className={styles.checkboxLabel}>
                                <input type="checkbox" /> {cat}
                            </label>
                        ))}
                    </div>
                </div>

                <div className={styles.filterGroup}>
                    <span className={styles.filterTitle}>Price Range</span>
                    <div className={styles.filterList}>
                        <label className={styles.checkboxLabel}><input type="checkbox" /> Under $50</label>
                        <label className={styles.checkboxLabel}><input type="checkbox" /> $50 - $100</label>
                        <label className={styles.checkboxLabel}><input type="checkbox" /> $100 - $500</label>
                        <label className={styles.checkboxLabel}><input type="checkbox" /> Over $500</label>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.title}>All Products</h1>
                    <select style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}>
                        <option>Sort by: Featured</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>
                </header>

                <div className={styles.productGrid}>
                    {MOCK_PRODUCTS.map(product => (
                        <Link href={`/product/${product.slug}`} key={product.id} className={styles.productCard}>
                            <div className={styles.imageArea}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }}
                                />
                            </div>
                            <div className={styles.details}>
                                <span className={styles.productCategory}>{product.category}</span>
                                <strong className={styles.productName}>{product.name}</strong>
                                <div className={styles.priceRow}>
                                    <span className={styles.price}>${product.price.toFixed(2)}</span>
                                    <button className={styles.addToCartBtn}>Add</button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
